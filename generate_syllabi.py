#!/usr/bin/env python3
"""
Generator dokumen Silabus / RPS (PDF A4) untuk seluruh mata kuliah
Program Studi Sarjana (S1) Teknik Informatika — Institut Teknologi Nusantara (ITN).

Sekaligus memvalidasi integritas graf prasyarat (DAG) dan mengekspor data terpadu ke:
  - data/courses.json
  - js/courses-data.js
  - silabus/<KODE>-Silabus-<Slug>.pdf
"""

import json
import os
import re
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

# Import dataset
SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
sys.path.insert(0, str(SCRIPT_DIR))
from course_catalog import COURSES  # noqa: E402

SILABUS_DIR = ROOT_DIR / "silabus"
DATA_DIR = ROOT_DIR / "data"
JS_DIR = ROOT_DIR / "js"

# Palet warna institusi ITN
NAVY = colors.HexColor("#0F2647")
NAVY_DARK = colors.HexColor("#09182E")
COBALT = colors.HexColor("#1D4ED8")
GOLD = colors.HexColor("#C88A1E")
SLATE_900 = colors.HexColor("#0F172A")
SLATE_700 = colors.HexColor("#334155")
SLATE_500 = colors.HexColor("#64748B")
SLATE_200 = colors.HexColor("#E2E8F0")
SLATE_100 = colors.HexColor("#F1F5F9")
SLATE_50 = colors.HexColor("#F8FAFC")
EMERALD_BG = colors.HexColor("#ECFDF5")
EMERALD_TEXT = colors.HexColor("#065F46")
INDIGO_BG = colors.HexColor("#EEF2FF")
INDIGO_TEXT = colors.HexColor("#1E3A8A")


def register_fonts():
    font_dir = Path("/usr/share/fonts/TTF")
    pdfmetrics.registerFont(TTFont("OpenSans", str(font_dir / "OpenSans-Regular.ttf")))
    pdfmetrics.registerFont(TTFont("OpenSans-Bold", str(font_dir / "OpenSans-Bold.ttf")))
    pdfmetrics.registerFont(TTFont("OpenSans-Italic", str(font_dir / "OpenSans-Italic.ttf")))
    pdfmetrics.registerFont(TTFont("OpenSans-BoldItalic", str(font_dir / "OpenSans-BoldItalic.ttf")))
    registerFontFamily(
        "OpenSans",
        normal="OpenSans",
        bold="OpenSans-Bold",
        italic="OpenSans-Italic",
        boldItalic="OpenSans-BoldItalic",
    )
    pdfmetrics.registerFont(TTFont("Mono", str(font_dir / "DejaVuSansMono.ttf")))
    pdfmetrics.registerFont(TTFont("Mono-Bold", str(font_dir / "DejaVuSansMono-Bold.ttf")))


def slugify(name: str) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9]+", "-", name).strip("-")
    return cleaned


def validate_and_enrich(courses: list) -> list:
    by_code = {c["kode"]: c for c in courses}
    assert len(by_code) == len(courses), "Kode mata kuliah harus unik!"

    # Validasi field wajib & relasi prasyarat
    dependents = {c["kode"]: [] for c in courses}
    for c in courses:
        for req_key in ("capaian_pembelajaran", "silabus", "prasyarat", "tech_stack"):
            assert req_key in c, f"Field {req_key} tidak ditemukan pada {c['kode']}"
        assert len(c["capaian_pembelajaran"]) >= 3, f"CPMK kurang pada {c['kode']}"
        assert len(c["silabus"]) == 16, f"Silabus harus 16 minggu pada {c['kode']}"
        assert len(c["tech_stack"]) >= 3, f"Tech stack kurang pada {c['kode']}"

        for p in c["prasyarat"]:
            pk = p["kode"]
            assert pk in by_code, f"Prasyarat {pk} untuk {c['kode']} tidak ada di katalog!"
            parent = by_code[pk]
            if c["kategori"] == "peminatan":
                assert parent["kategori"] == "wajib", (
                    f"Prasyarat peminatan {c['kode']} ({pk}) seharusnya berstatus Mata Kuliah Wajib!"
                )
            assert parent["semester"] < c["semester"], (
                f"Urutan semester tidak valid: {pk} (Sem {parent['semester']}) -> "
                f"{c['kode']} (Sem {c['semester']})"
            )
            dependents[pk].append(c["kode"])

    # Perkaya data setiap MK
    enriched = []
    for c in courses:
        item = dict(c)
        slug = slugify(c["nama"])
        filename = f"{c['kode']}-Silabus-{slug}.pdf"
        item["pdf_filename"] = filename
        item["pdf_url"] = f"silabus/{filename}"
        item["membuka_mk"] = dependents[c["kode"]]
        enriched.append(item)

    return enriched


class NumberedCanvas(canvas.Canvas):
    """Canvas khusus dengan header kecil halaman lanjutan dan footer nomor halaman 'X dari Y'."""

    def __init__(self, *args, course_meta=None, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []
        self._course_meta = course_meta or {}

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_chrome(num_pages)
            super().showPage()
        super().save()

    def draw_chrome(self, page_count):
        width, height = A4
        page_num = self._pageNumber

        self.saveState()

        # Header halaman 1: Banner Institusi Resmi
        if page_num == 1:
            banner_h = 26 * mm
            self.setFillColor(NAVY)
            self.rect(0, height - banner_h, width, banner_h, fill=1, stroke=0)
            self.setFillColor(GOLD)
            self.rect(0, height - banner_h - 1.5 * mm, width, 1.5 * mm, fill=1, stroke=0)

            # Lambang geometris kecil di kiri banner
            cx, cy = 22 * mm, height - 13 * mm
            self.setStrokeColor(GOLD)
            self.setLineWidth(1.4)
            self.circle(cx, cy, 7.2 * mm, stroke=1, fill=0)
            self.setFillColor(colors.white)
            self.setFont("OpenSans-Bold", 8.5)
            self.drawCentredString(cx, cy - 3, "ITN")

            # Teks institusi
            self.setFillColor(colors.white)
            self.setFont("OpenSans-Bold", 11.5)
            self.drawString(33 * mm, height - 10.5 * mm, "INSTITUT TEKNOLOGI NUSANTARA")
            self.setFont("OpenSans", 8.5)
            self.setFillColor(colors.HexColor("#CBD5E1"))
            self.drawString(
                33 * mm,
                height - 15.5 * mm,
                "Fakultas Teknologi Informasi dan Komputer  •  Program Studi Sarjana (S1) Teknik Informatika",
            )
            self.setFont("OpenSans-Italic", 7.8)
            self.setFillColor(colors.HexColor("#FDE68A"))
            self.drawString(
                33 * mm,
                height - 20.5 * mm,
                "Dokumen Rencana Pembelajaran Semester (RPS) & Silabus Resmi — Kurikulum OBE 2025",
            )

            # Badge kode MK di kanan banner
            kode = self._course_meta.get("kode", "")
            self.setFillColor(colors.HexColor("#1E3A5F"))
            self.roundRect(width - 42 * mm, height - 18.5 * mm, 26 * mm, 10.5 * mm, 2.5 * mm, fill=1, stroke=0)
            self.setFillColor(colors.white)
            self.setFont("Mono-Bold", 10)
            self.drawCentredString(width - 29 * mm, height - 14.8 * mm, kode)
        else:
            # Running header halaman lanjutan
            self.setStrokeColor(SLATE_200)
            self.setLineWidth(0.7)
            self.line(16 * mm, height - 14 * mm, width - 16 * mm, height - 14 * mm)
            self.setFillColor(NAVY)
            self.setFont("OpenSans-Bold", 8)
            self.drawString(
                16 * mm,
                height - 11.5 * mm,
                f"RPS & Silabus  |  {self._course_meta.get('kode', '')} — {self._course_meta.get('nama', '')}",
            )
            self.setFillColor(SLATE_500)
            self.setFont("OpenSans", 7.5)
            self.drawRightString(width - 16 * mm, height - 11.5 * mm, "Prodi Teknik Informatika — FTIK ITN")

        # Footer pada semua halaman
        self.setStrokeColor(SLATE_200)
        self.setLineWidth(0.7)
        self.line(16 * mm, 14 * mm, width - 16 * mm, 14 * mm)
        self.setFillColor(SLATE_500)
        self.setFont("OpenSans", 7.3)
        self.drawString(
            16 * mm,
            9.5 * mm,
            "Jl. Taman Sari Nusantara No. 18, Bandung 40132  •  sekretariat.if@itn.ac.id  •  https://if.itn.ac.id",
        )
        self.setFont("OpenSans-Bold", 7.5)
        self.setFillColor(NAVY)
        self.drawRightString(width - 16 * mm, 9.5 * mm, f"Halaman {page_num} dari {page_count}")
        self.restoreState()


def build_styles():
    base = getSampleStyleSheet()
    return {
        "title": ParagraphStyle(
            "CourseTitle",
            parent=base["Title"],
            fontName="OpenSans-Bold",
            fontSize=16,
            leading=20,
            textColor=NAVY,
            alignment=TA_LEFT,
            spaceAfter=2,
        ),
        "subtitle": ParagraphStyle(
            "CourseSubtitle",
            parent=base["Normal"],
            fontName="OpenSans-Italic",
            fontSize=9.5,
            leading=13,
            textColor=SLATE_500,
            spaceAfter=8,
        ),
        "h2": ParagraphStyle(
            "SectionHeading",
            parent=base["Heading2"],
            fontName="OpenSans-Bold",
            fontSize=10.5,
            leading=14,
            textColor=NAVY,
            spaceBefore=10,
            spaceAfter=4,
            keepWithNext=True,
        ),
        "body": ParagraphStyle(
            "BodyText",
            parent=base["Normal"],
            fontName="OpenSans",
            fontSize=8.6,
            leading=12.8,
            textColor=SLATE_700,
            alignment=TA_JUSTIFY,
            spaceAfter=4,
        ),
        "body_left": ParagraphStyle(
            "BodyLeft",
            parent=base["Normal"],
            fontName="OpenSans",
            fontSize=8.4,
            leading=12.4,
            textColor=SLATE_700,
            alignment=TA_LEFT,
            spaceAfter=4,
        ),
        "cell": ParagraphStyle(
            "CellText",
            parent=base["Normal"],
            fontName="OpenSans",
            fontSize=8.1,
            leading=11.4,
            textColor=SLATE_700,
        ),
        "cell_bold": ParagraphStyle(
            "CellBold",
            parent=base["Normal"],
            fontName="OpenSans-Bold",
            fontSize=8.1,
            leading=11.4,
            textColor=SLATE_900,
        ),
        "cell_mono": ParagraphStyle(
            "CellMono",
            parent=base["Normal"],
            fontName="Mono-Bold",
            fontSize=7.8,
            leading=11,
            textColor=NAVY,
            alignment=TA_CENTER,
        ),
        "cell_header": ParagraphStyle(
            "CellHeader",
            parent=base["Normal"],
            fontName="OpenSans-Bold",
            fontSize=8.2,
            leading=11,
            textColor=colors.white,
        ),
        "cell_header_center": ParagraphStyle(
            "CellHeaderCenter",
            parent=base["Normal"],
            fontName="OpenSans-Bold",
            fontSize=8.2,
            leading=11,
            textColor=colors.white,
            alignment=TA_CENTER,
        ),
        "cell_center": ParagraphStyle(
            "CellCenter",
            parent=base["Normal"],
            fontName="OpenSans",
            fontSize=8.0,
            leading=11,
            textColor=SLATE_700,
            alignment=TA_CENTER,
        ),
        "meta_label": ParagraphStyle(
            "MetaLabel",
            parent=base["Normal"],
            fontName="OpenSans-Bold",
            fontSize=7.6,
            leading=10.5,
            textColor=SLATE_500,
        ),
        "meta_val": ParagraphStyle(
            "MetaVal",
            parent=base["Normal"],
            fontName="OpenSans-Bold",
            fontSize=8.5,
            leading=11.5,
            textColor=SLATE_900,
        ),
        "note": ParagraphStyle(
            "NoteText",
            parent=base["Normal"],
            fontName="OpenSans-Italic",
            fontSize=8.0,
            leading=11.5,
            textColor=SLATE_500,
            spaceBefore=2,
            spaceAfter=4,
        ),
    }


def section_heading(title_text: str, styles: dict):
    return [
        Paragraph(escape(title_text), styles["h2"]),
        HRFlowable(width="100%", thickness=0.8, color=GOLD, spaceBefore=0, spaceAfter=5),
    ]


def generate_pdf(course: dict, by_code: dict, output_path: Path, styles: dict):
    doc = SimpleDocTemplate(
        str(output_path),
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=32 * mm,  # Memberi ruang untuk banner halaman 1
        bottomMargin=19 * mm,
        title=f"Silabus {course['kode']} - {course['nama']}",
        author="Program Studi Teknik Informatika, Institut Teknologi Nusantara",
        subject=f"Rencana Pembelajaran Semester (RPS) {course['nama']}",
    )

    content_width = A4[0] - 32 * mm
    story = []

    # Judul Mata Kuliah
    kategori_label = (
        "MATA KULIAH WAJIB"
        if course["kategori"] == "wajib"
        else "MATA KULIAH PEMINATAN"
    )
    if course.get("tambahan_prasyarat"):
        kategori_label += " (FONDASI PRASYARAT)"

    story.append(Paragraph(escape(course["nama"]), styles["title"]))
    story.append(
        Paragraph(
            f"{escape(course['nama_inggris'])}  •  <b>{escape(kategori_label)}</b>",
            styles["subtitle"],
        )
    )

    # Tabel Metadata Utama
    meta_rows = [
        [
            Paragraph("KODE MATA KULIAH", styles["meta_label"]),
            Paragraph("BOBOT / SEMESTER", styles["meta_label"]),
            Paragraph("RUMPUN KEILMUAN", styles["meta_label"]),
            Paragraph("DOSEN KOORDINATOR", styles["meta_label"]),
        ],
        [
            Paragraph(escape(course["kode"]), styles["meta_val"]),
            Paragraph(f"{course['sks']} SKS  •  Semester {course['semester']}", styles["meta_val"]),
            Paragraph(escape(course["rumpun"]), styles["meta_val"]),
            Paragraph(escape(course["koordinator"]), styles["meta_val"]),
        ],
    ]
    meta_table = Table(
        meta_rows,
        colWidths=[content_width * 0.19, content_width * 0.21, content_width * 0.30, content_width * 0.30],
    )
    meta_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), SLATE_50),
                ("BOX", (0, 0), (-1, -1), 0.7, SLATE_200),
                ("LINEBEFORE", (1, 0), (-1, -1), 0.5, SLATE_200),
                ("TOPPADDING", (0, 0), (-1, 0), 6),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 2),
                ("TOPPADDING", (0, 1), (-1, 1), 1),
                ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(meta_table)
    story.append(Spacer(1, 5))

    # 1. Deskripsi Mata Kuliah
    story.extend(section_heading("1. Deskripsi Mata Kuliah", styles))
    story.append(Paragraph(escape(course["deskripsi"]), styles["body"]))

    # 2. Prasyarat & Keterkaitan Kurikulum
    story.extend(section_heading("2. Prasyarat Mata Kuliah & Keterkaitan Kurikulum", styles))
    if course["prasyarat"]:
        prereq_rows = [
            [
                Paragraph("Kode", styles["cell_header_center"]),
                Paragraph("Mata Kuliah Prasyarat", styles["cell_header"]),
                Paragraph("Status Kelulusan", styles["cell_header"]),
            ]
        ]
        for p in course["prasyarat"]:
            ref = by_code[p["kode"]]
            prereq_rows.append(
                [
                    Paragraph(escape(p["kode"]), styles["cell_mono"]),
                    Paragraph(f"<b>{escape(ref['nama'])}</b> (Semester {ref['semester']}, {ref['sks']} SKS)", styles["cell"]),
                    Paragraph(escape(p["status"]), styles["cell"]),
                ]
            )
        ptable = Table(
            prereq_rows,
            colWidths=[content_width * 0.16, content_width * 0.58, content_width * 0.26],
        )
        ptable.setStyle(
            TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                    ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
                    ("GRID", (0, 0), (-1, -1), 0.45, SLATE_200),
                    ("TOPPADDING", (0, 0), (-1, -1), 4.5),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
                    ("LEFTPADDING", (0, 0), (-1, -1), 6),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ]
            )
        )
        story.append(ptable)
    else:
        story.append(Paragraph("<b>Tidak ada mata kuliah prasyarat di tingkat prodi.</b>", styles["body"]))

    if course.get("catatan_prasyarat"):
        story.append(Paragraph(f"Catatan: {escape(course['catatan_prasyarat'])}", styles["note"]))

    if course.get("membuka_mk"):
        unlocked_str = ", ".join(
            f"{mk_code} ({by_code[mk_code]['nama']})" for mk_code in course["membuka_mk"]
        )
        story.append(
            Paragraph(
                f"<b>Membuka Akses Mata Kuliah Lanjutan:</b> {escape(unlocked_str)}",
                styles["body_left"],
            )
        )

    # 3. Capaian Pembelajaran (CPMK)
    story.extend(section_heading("3. Capaian Pembelajaran Mata Kuliah (CPMK)", styles))
    cpmk_rows = [
        [
            Paragraph("Kode", styles["cell_header_center"]),
            Paragraph("CPL", styles["cell_header_center"]),
            Paragraph("Rumusan Capaian Pembelajaran", styles["cell_header"]),
        ]
    ]
    for item in course["capaian_pembelajaran"]:
        cpmk_rows.append(
            [
                Paragraph(escape(item["kode"]), styles["cell_mono"]),
                Paragraph(escape(item["cpl"]), styles["cell_center"]),
                Paragraph(escape(item["deskripsi"]), styles["cell"]),
            ]
        )
    cpmk_table = Table(
        cpmk_rows,
        colWidths=[content_width * 0.14, content_width * 0.11, content_width * 0.75],
        repeatRows=1,
    )
    cpmk_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
                ("GRID", (0, 0), (-1, -1), 0.45, SLATE_200),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(cpmk_table)

    # 4. Tech Stack & Perangkat Pembelajaran
    story.extend(section_heading("4. Tech Stack & Perangkat Pembelajaran", styles))
    ts_rows = [
        [
            Paragraph("Teknologi / Perangkat", styles["cell_header"]),
            Paragraph("Kategori", styles["cell_header"]),
            Paragraph("Peran dalam Pembelajaran", styles["cell_header"]),
        ]
    ]
    for ts in course["tech_stack"]:
        ts_rows.append(
            [
                Paragraph(escape(ts["nama"]), styles["cell_bold"]),
                Paragraph(escape(ts["kategori"]), styles["cell"]),
                Paragraph(escape(ts["peran"]), styles["cell"]),
            ]
        )
    ts_table = Table(
        ts_rows,
        colWidths=[content_width * 0.27, content_width * 0.22, content_width * 0.51],
        repeatRows=1,
    )
    ts_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
                ("GRID", (0, 0), (-1, -1), 0.45, SLATE_200),
                ("TOPPADDING", (0, 0), (-1, -1), 4.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(ts_table)

    # 5. Silabus Lengkap 16 Pertemuan
    story.extend(section_heading("5. Silabus & Rencana Pembelajaran Mingguan (16 Pertemuan)", styles))
    syl_rows = [
        [
            Paragraph("Mg", styles["cell_header_center"]),
            Paragraph("Topik Utama", styles["cell_header"]),
            Paragraph("Rincian Materi yang Dipelajari", styles["cell_header"]),
            Paragraph("Metode", styles["cell_header_center"]),
        ]
    ]
    highlight_rows = []
    for idx, week in enumerate(course["silabus"], start=1):
        is_exam = week["minggu"] in (8, 16)
        if is_exam:
            highlight_rows.append(idx)
        syl_rows.append(
            [
                Paragraph(str(week["minggu"]), styles["cell_mono"]),
                Paragraph(escape(week["topik"]), styles["cell_bold"]),
                Paragraph(escape(week["submateri"]), styles["cell"]),
                Paragraph(escape(week["metode"]), styles["cell_center"]),
            ]
        )
    syl_table = Table(
        syl_rows,
        colWidths=[content_width * 0.07, content_width * 0.29, content_width * 0.48, content_width * 0.16],
        repeatRows=1,
    )
    syl_style = [
        ("BACKGROUND", (0, 0), (-1, 0), NAVY),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
        ("GRID", (0, 0), (-1, -1), 0.45, SLATE_200),
        ("TOPPADDING", (0, 0), (-1, -1), 4.5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4.5),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ]
    for r in highlight_rows:
        syl_style.append(("BACKGROUND", (0, r), (-1, r), INDIGO_BG))
    syl_table.setStyle(TableStyle(syl_style))
    story.append(syl_table)

    # 6. Evaluasi & Referensi Utama (dijaga tetap rapi bersama)
    eval_block = []
    eval_block.extend(section_heading("6. Komponen Evaluasi & Referensi Pustaka Utama", styles))

    eval_rows = [
        [
            Paragraph("Komponen Penilaian", styles["cell_header"]),
            Paragraph("Bobot", styles["cell_header_center"]),
        ]
    ]
    for ev in course["evaluasi"]:
        eval_rows.append(
            [
                Paragraph(escape(ev["komponen"]), styles["cell"]),
                Paragraph(f"<b>{escape(ev['bobot'])}</b>", styles["cell_center"]),
            ]
        )
    eval_table = Table(eval_rows, colWidths=[content_width * 0.80, content_width * 0.20])
    eval_table.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), NAVY),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, SLATE_50]),
                ("GRID", (0, 0), (-1, -1), 0.45, SLATE_200),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    eval_block.append(eval_table)
    eval_block.append(Spacer(1, 6))
    eval_block.append(Paragraph("<b>Referensi Pustaka Utama:</b>", styles["cell_bold"]))
    for i, ref in enumerate(course["referensi"], start=1):
        eval_block.append(Paragraph(f"{i}. {escape(ref)}", styles["cell"]))

    # Blok Pengesahan RPS resmi khas perguruan tinggi Indonesia
    eval_block.append(Spacer(1, 14))
    sign_rows = [
        [
            Paragraph("Disusun oleh,<br/><b>Koordinator Mata Kuliah</b>", styles["cell_center"]),
            Paragraph("Diperiksa oleh,<br/><b>Ketua Tim Kurikulum Prodi</b>", styles["cell_center"]),
            Paragraph("Disahkan oleh,<br/><b>Ketua Program Studi Teknik Informatika</b>", styles["cell_center"]),
        ],
        [
            Paragraph("<br/><br/>", styles["cell_center"]),
            Paragraph("<br/><br/>", styles["cell_center"]),
            Paragraph("<br/><br/>", styles["cell_center"]),
        ],
        [
            Paragraph(f"<b>{escape(course['koordinator'])}</b><br/>NIP. 198407152010121002", styles["cell_center"]),
            Paragraph("<b>Dr. Hendra Wijaya, M.T.</b><br/>NIP. 197903222006041001", styles["cell_center"]),
            Paragraph("<b>Prof. Dr. Ir. Agung Darmawan, M.Sc.</b><br/>NIP. 197111081998021001", styles["cell_center"]),
        ],
    ]
    sign_table = Table(
        sign_rows,
        colWidths=[content_width / 3.0, content_width / 3.0, content_width / 3.0],
    )
    sign_table.setStyle(
        TableStyle(
            [
                ("BOX", (0, 0), (-1, -1), 0.5, SLATE_200),
                ("LINEBEFORE", (1, 0), (-1, -1), 0.5, SLATE_200),
                ("BACKGROUND", (0, 0), (-1, 0), SLATE_50),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    eval_block.append(sign_table)

    story.append(KeepTogether(eval_block))

    # Build PDF menggunakan NumberedCanvas agar tiap halaman memiliki header & footer
    doc.build(
        story,
        canvasmaker=lambda *args, **kwargs: NumberedCanvas(
            *args, course_meta=course, **kwargs
        ),
    )


def main():
    SILABUS_DIR.mkdir(parents=True, exist_ok=True)
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    JS_DIR.mkdir(parents=True, exist_ok=True)

    register_fonts()
    styles = build_styles()
    enriched = validate_and_enrich(COURSES)
    by_code = {c["kode"]: c for c in enriched}

    print(f"Memvalidasi & membuat PDF silabus untuk {len(enriched)} mata kuliah...")
    for course in enriched:
        out_file = SILABUS_DIR / course["pdf_filename"]
        generate_pdf(course, by_code, out_file, styles)
        size_kb = max(1, round(out_file.stat().st_size / 1024))
        course["pdf_size_kb"] = size_kb
        print(f"  [OK] {course['kode']} — {course['nama']} -> {out_file.name} ({size_kb} KB)")

    # Tulis canonical JSON
    json_path = DATA_DIR / "courses.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(enriched, f, ensure_ascii=False, indent=2)
    print(f"\nData JSON tersimpan di: {json_path}")

    # Tulis JS data bundle agar berjalan baik via HTTP maupun file://
    js_path = JS_DIR / "courses-data.js"
    with open(js_path, "w", encoding="utf-8") as f:
        f.write("// Dihasilkan otomatis oleh scripts/generate_syllabi.py — jangan sunting manual.\n")
        f.write("window.COURSES_DATA = ")
        json.dump(enriched, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print(f"Data JS tersimpan di: {js_path}")

    wajib_count = sum(1 for c in enriched if c["kategori"] == "wajib")
    peminatan_count = sum(1 for c in enriched if c["kategori"] == "peminatan")
    print(f"\nSelesai! Total: {len(enriched)} MK ({wajib_count} Wajib, {peminatan_count} Peminatan).")


if __name__ == "__main__":
    main()

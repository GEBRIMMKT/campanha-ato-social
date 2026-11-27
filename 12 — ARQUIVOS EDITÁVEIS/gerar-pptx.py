"""Gera um PowerPoint (.pptx) 16:9 com uma imagem por slide, sem bibliotecas externas.
Uso: python3 gerar-pptx.py <pasta-com-jpgs-01..NN> <saida.pptx> [titulos.txt]
Os slides ficam como imagem (fiéis ao design); textos editáveis estão no HTML da apresentação."""
import sys, os, zipfile, datetime
src, out = sys.argv[1], sys.argv[2]
titulos = open(sys.argv[3]).read().splitlines() if len(sys.argv) > 3 else []
imgs = sorted(f for f in os.listdir(src) if f.lower().endswith('.jpg'))
CX, CY = 12192000, 6858000
NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"'
H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
GRP = '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')
ct = [H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
      '<Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/>',
      '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
      '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>',
      '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>',
      '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>',
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
      '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>']
for i in range(1, len(imgs) + 1):
    ct.append(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>')
ct.append('</Types>')
theme = H + '''<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Ato a ato"><a:themeElements>
<a:clrScheme name="Ato Social"><a:dk1><a:srgbClr val="23214F"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="2D2A6E"/></a:dk2><a:lt2><a:srgbClr val="FFF9EE"/></a:lt2>
<a:accent1><a:srgbClr val="EE6A3C"/></a:accent1><a:accent2><a:srgbClr val="F6C445"/></a:accent2><a:accent3><a:srgbClr val="A8CBB4"/></a:accent3><a:accent4><a:srgbClr val="F2A88B"/></a:accent4><a:accent5><a:srgbClr val="A4492C"/></a:accent5><a:accent6><a:srgbClr val="FCEFC7"/></a:accent6>
<a:hlink><a:srgbClr val="2D2A6E"/></a:hlink><a:folHlink><a:srgbClr val="A4492C"/></a:folHlink></a:clrScheme>
<a:fontScheme name="Ato Social"><a:majorFont><a:latin typeface="Avenir Next"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Avenir Next"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>
<a:fmtScheme name="Office"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
<a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
<a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
<a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>
</a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>'''
master = H + f'<p:sldMaster {NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>{GRP}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>'
layout = H + f'<p:sldLayout {NS} type="blank" preserve="1"><p:cSld name="Em branco"><p:spTree>{GRP}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>'
REL = lambda rels: H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + ''.join(f'<Relationship Id="{i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/{t}" Target="{g}"/>' for i, t, g in rels) + '</Relationships>'
now = datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('[Content_Types].xml', ''.join(ct))
    z.writestr('_rels/.rels', H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>')
    z.writestr('docProps/core.xml', H + f'<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>Ato a ato · Ato Social × Athenia Studio</dc:title><dc:creator>Athenia Studio</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">{now}</dcterms:created></cp:coreProperties>')
    z.writestr('docProps/app.xml', H + f'<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Athenia Studio</Application><Slides>{len(imgs)}</Slides></Properties>')
    z.writestr('ppt/theme/theme1.xml', theme)
    z.writestr('ppt/slideMasters/slideMaster1.xml', master)
    z.writestr('ppt/slideMasters/_rels/slideMaster1.xml.rels', REL([('rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'), ('rId2', 'theme', '../theme/theme1.xml')]))
    z.writestr('ppt/slideLayouts/slideLayout1.xml', layout)
    z.writestr('ppt/slideLayouts/_rels/slideLayout1.xml.rels', REL([('rId1', 'slideMaster', '../slideMasters/slideMaster1.xml')]))
    pres_rels = [('rId1', 'slideMaster', 'slideMasters/slideMaster1.xml'), ('rId2', 'theme', 'theme/theme1.xml')]
    ids = ''
    for i, f in enumerate(imgs, 1):
        z.write(os.path.join(src, f), f'ppt/media/image{i}.jpg')
        nome = esc(titulos[i - 1]) if i - 1 < len(titulos) else f'Slide {i}'
        z.writestr(f'ppt/slides/slide{i}.xml', H + f'<p:sld {NS}><p:cSld name="{nome}"><p:spTree>{GRP}<p:pic><p:nvPicPr><p:cNvPr id="2" name="{nome}" descr="{nome}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{CX}" cy="{CY}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>')
        z.writestr(f'ppt/slides/_rels/slide{i}.xml.rels', REL([('rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'), ('rId2', 'image', f'../media/image{i}.jpg')]))
        pres_rels.append((f'rId{i + 2}', 'slide', f'slides/slide{i}.xml'))
        ids += f'<p:sldId id="{255 + i}" r:id="rId{i + 2}"/>'
    z.writestr('ppt/presentation.xml', H + f'<p:presentation {NS} saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>{ids}</p:sldIdLst><p:sldSz cx="{CX}" cy="{CY}"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle/></p:presentation>')
    z.writestr('ppt/_rels/presentation.xml.rels', REL(pres_rels))
print('ok', len(imgs), 'slides →', out)

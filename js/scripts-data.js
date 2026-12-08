window.PANEL_DATA = {
 "groups": [
  {
   "key": "all",
   "label": "全部"
  },
  {
   "key": "ab",
   "label": "画板"
  },
  {
   "key": "color",
   "label": "颜色"
  },
  {
   "key": "path",
   "label": "路径"
  },
  {
   "key": "stroke",
   "label": "描边"
  },
  {
   "key": "text",
   "label": "文本"
  },
  {
   "key": "name",
   "label": "命名整理"
  },
  {
   "key": "file",
   "label": "导出文件"
  },
  {
   "key": "xform",
   "label": "变换尺寸"
  }
 ],
 "scripts": [
  {
   "id": "p001",
   "file": "p001_AlignToArtboards.jsx",
   "name": "对象对齐到画板",
   "en": "AlignToArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p002",
   "file": "p002_ArtboardsFinder.jsx",
   "name": "画板搜索定位",
   "en": "ArtboardsFinder",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p003",
   "file": "p003_ArtboardsRemapper.jsx",
   "name": "画板名导入导出",
   "en": "ArtboardsRemapper",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p004",
   "file": "p004_CenterClipsToArtboards.jsx",
   "name": "剪切组居中画板",
   "en": "CenterClipsToArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p005",
   "file": "p005_DrawRectanglesByArtboards.jsx",
   "name": "按画板画矩形(含出血)",
   "en": "DrawRectanglesByArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p006",
   "file": "p006_DuplicateArtboardsLight.jsx",
   "name": "复制画板(带内容)",
   "en": "DuplicateArtboardsLight",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p007",
   "file": "p007_DuplicateToArtboards.jsx",
   "name": "对象复制到多画板",
   "en": "DuplicateToArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p008",
   "file": "p008_FitArtboardsToArtwork.jsx",
   "name": "画板适配内容",
   "en": "FitArtboardsToArtwork",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p009",
   "file": "p009_FitSelectionToArtboards.jsx",
   "name": "对象适配各画板",
   "en": "FitSelectionToArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p010",
   "file": "p010_FitSelectionToArtboards_Lite.jsx",
   "name": "对象适配画板(简版)",
   "en": "FitSelectionToArtboards-Lite",
   "group": "ab",
   "ui": false
  },
  {
   "id": "p011",
   "file": "p011_GroupArtboardObjects.jsx",
   "name": "按画板编组对象",
   "en": "GroupArtboardObjects",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p012",
   "file": "p012_MaskArtboards.jsx",
   "name": "按画板建剪切蒙版",
   "en": "MaskArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p013",
   "file": "p013_MoveArtboards.jsx",
   "name": "移动画板(带内容)",
   "en": "MoveArtboards",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p014",
   "file": "p014_RenameArtboardAsLayer.jsx",
   "name": "画板按图层重命名",
   "en": "RenameArtboardAsLayer",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p015",
   "file": "p015_RenameArtboardAsSize.jsx",
   "name": "画板按尺寸重命名",
   "en": "RenameArtboardAsSize",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p016",
   "file": "p016_RenameArtboardAsTopObj.jsx",
   "name": "画板按顶层对象重命名",
   "en": "RenameArtboardAsTopObj",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p017",
   "file": "p017_SelectArtboardObjects.jsx",
   "name": "选择画板内对象",
   "en": "SelectArtboardObjects",
   "group": "ab",
   "ui": true
  },
  {
   "id": "p018",
   "file": "p018_AverageColors.jsx",
   "name": "平均颜色",
   "en": "AverageColors",
   "group": "color",
   "ui": true
  },
  {
   "id": "p019",
   "file": "p019_BeautifySwatchNames.jsx",
   "name": "色板智能命名(全库)",
   "en": "BeautifySwatchNames",
   "group": "color",
   "ui": true
  },
  {
   "id": "p020",
   "file": "p020_BeautifySwatchNames_Lite.jsx",
   "name": "色板智能命名(精简)",
   "en": "BeautifySwatchNames-Lite",
   "group": "color",
   "ui": true
  },
  {
   "id": "p021",
   "file": "p021_ColorBlindSimulator.jsx",
   "name": "色盲模拟",
   "en": "ColorBlindSimulator",
   "group": "color",
   "ui": true
  },
  {
   "id": "p022",
   "file": "p022_ColorCorrector.jsx",
   "name": "颜色通道校正",
   "en": "ColorCorrector",
   "group": "color",
   "ui": true
  },
  {
   "id": "p023",
   "file": "p023_ColorGroupReplacer.jsx",
   "name": "色组专色替换",
   "en": "ColorGroupReplacer",
   "group": "color",
   "ui": true
  },
  {
   "id": "p024",
   "file": "p024_ContrastChecker.jsx",
   "name": "对比度检测 WCAG",
   "en": "ContrastChecker",
   "group": "color",
   "ui": true
  },
  {
   "id": "p025",
   "file": "p025_ConvertToGradient.jsx",
   "name": "纯色转渐变",
   "en": "ConvertToGradient",
   "group": "color",
   "ui": true
  },
  {
   "id": "p026",
   "file": "p026_CycleColors.jsx",
   "name": "对象颜色轮换",
   "en": "CycleColors",
   "group": "color",
   "ui": true
  },
  {
   "id": "p027",
   "file": "p027_CycleGradient.jsx",
   "name": "渐变色轮换",
   "en": "CycleGradient",
   "group": "color",
   "ui": true
  },
  {
   "id": "p028",
   "file": "p028_CycleGradientBackward.jsx",
   "name": "渐变色后移",
   "en": "CycleGradientBackward",
   "group": "color",
   "ui": false
  },
  {
   "id": "p029",
   "file": "p029_CycleGradientForward.jsx",
   "name": "渐变色前移",
   "en": "CycleGradientForward",
   "group": "color",
   "ui": false
  },
  {
   "id": "p030",
   "file": "p030_CycleGradientRandom.jsx",
   "name": "渐变色随机",
   "en": "CycleGradientRandom",
   "group": "color",
   "ui": false
  },
  {
   "id": "p031",
   "file": "p031_DistributeGradientStops.jsx",
   "name": "渐变滑块均分",
   "en": "DistributeGradientStops",
   "group": "color",
   "ui": false
  },
  {
   "id": "p032",
   "file": "p032_GrayscaleToOpacity.jsx",
   "name": "灰度转不透明度",
   "en": "GrayscaleToOpacity",
   "group": "color",
   "ui": false
  },
  {
   "id": "p033",
   "file": "p033_HexToSwatches.jsx",
   "name": "HEX 转色板",
   "en": "HexToSwatches",
   "group": "color",
   "ui": true
  },
  {
   "id": "p034",
   "file": "p034_MatchColors.jsx",
   "name": "颜色匹配",
   "en": "MatchColors",
   "group": "color",
   "ui": true
  },
  {
   "id": "p035",
   "file": "p035_RemoveGradientStops.jsx",
   "name": "删除中间渐变滑块",
   "en": "RemoveGradientStops",
   "group": "color",
   "ui": false
  },
  {
   "id": "p036",
   "file": "p036_ReverseGradientColor.jsx",
   "name": "渐变颜色反转",
   "en": "ReverseGradientColor",
   "group": "color",
   "ui": false
  },
  {
   "id": "p037",
   "file": "p037_SelectBySwatches.jsx",
   "name": "按色板选择对象",
   "en": "SelectBySwatches",
   "group": "color",
   "ui": true
  },
  {
   "id": "p038",
   "file": "p038_StrokeColorFromFill.jsx",
   "name": "描边取填充色",
   "en": "StrokeColorFromFill",
   "group": "color",
   "ui": true
  },
  {
   "id": "p039",
   "file": "p039_SyncGlobalColorsNames.jsx",
   "name": "全局色名同步",
   "en": "SyncGlobalColorsNames",
   "group": "color",
   "ui": true
  },
  {
   "id": "p040",
   "file": "p040_AveragePoints.jsx",
   "name": "锚点平均",
   "en": "AveragePoints",
   "group": "path",
   "ui": true
  },
  {
   "id": "p041",
   "file": "p041_CheckPixelPerfect.jsx",
   "name": "像素对齐检查",
   "en": "CheckPixelPerfect",
   "group": "path",
   "ui": false
  },
  {
   "id": "p042",
   "file": "p042_CornersSelector.jsx",
   "name": "选择角点(内/外)",
   "en": "CornersSelector",
   "group": "path",
   "ui": false
  },
  {
   "id": "p043",
   "file": "p043_DivideBottomPath.jsx",
   "name": "底层路径分割",
   "en": "DivideBottomPath",
   "group": "path",
   "ui": false
  },
  {
   "id": "p044",
   "file": "p044_DrawPathBySelectedPoints.jsx",
   "name": "锚点连成路径",
   "en": "DrawPathBySelectedPoints",
   "group": "path",
   "ui": false
  },
  {
   "id": "p045",
   "file": "p045_DrawPolyline.jsx",
   "name": "端点延长线",
   "en": "DrawPolyline",
   "group": "path",
   "ui": true
  },
  {
   "id": "p046",
   "file": "p046_ExtractFromGroup.jsx",
   "name": "从编组中提取",
   "en": "ExtractFromGroup",
   "group": "path",
   "ui": false
  },
  {
   "id": "p047",
   "file": "p047_ExtUngroup.jsx",
   "name": "深度取消编组",
   "en": "ExtUngroup",
   "group": "path",
   "ui": true
  },
  {
   "id": "p048",
   "file": "p048_MakeEnvelopesWithTops.jsx",
   "name": "顶部对象封套",
   "en": "MakeEnvelopesWithTops",
   "group": "path",
   "ui": false
  },
  {
   "id": "p049",
   "file": "p049_MirrorMove.jsx",
   "name": "镜像移动",
   "en": "MirrorMove",
   "group": "path",
   "ui": true
  },
  {
   "id": "p050",
   "file": "p050_NumeratesPoints.jsx",
   "name": "锚点编号",
   "en": "NumeratesPoints",
   "group": "path",
   "ui": true
  },
  {
   "id": "p051",
   "file": "p051_OffsetObjects.jsx",
   "name": "对象偏移(轮廓)",
   "en": "OffsetObjects",
   "group": "path",
   "ui": true
  },
  {
   "id": "p052",
   "file": "p052_OpacityMaskClip.jsx",
   "name": "蒙版剪切勾选",
   "en": "OpacityMaskClip",
   "group": "path",
   "ui": false
  },
  {
   "id": "p053",
   "file": "p053_PointsMoveRandom.jsx",
   "name": "锚点随机移动",
   "en": "PointsMoveRandom",
   "group": "path",
   "ui": true
  },
  {
   "id": "p054",
   "file": "p054_RandomScribble.jsx",
   "name": "随机涂鸦路径",
   "en": "RandomScribble",
   "group": "path",
   "ui": true
  },
  {
   "id": "p055",
   "file": "p055_RoundCoordinates.jsx",
   "name": "坐标取整",
   "en": "RoundCoordinates",
   "group": "path",
   "ui": false
  },
  {
   "id": "p056",
   "file": "p056_SelectOnlyPoints.jsx",
   "name": "仅选锚点",
   "en": "SelectOnlyPoints",
   "group": "path",
   "ui": false
  },
  {
   "id": "p057",
   "file": "p057_SelectPointsByType.jsx",
   "name": "按类型选锚点",
   "en": "SelectPointsByType",
   "group": "path",
   "ui": true
  },
  {
   "id": "p058",
   "file": "p058_SelectRotatedItems.jsx",
   "name": "选择旋转对象",
   "en": "SelectRotatedItems",
   "group": "path",
   "ui": false
  },
  {
   "id": "p059",
   "file": "p059_SetPointsCoordinates.jsx",
   "name": "设置锚点坐标",
   "en": "SetPointsCoordinates",
   "group": "path",
   "ui": true
  },
  {
   "id": "p060",
   "file": "p060_SplitPath.jsx",
   "name": "路径相减",
   "en": "SplitPath",
   "group": "path",
   "ui": true
  },
  {
   "id": "p061",
   "file": "p061_SubtractTopPath.jsx",
   "name": "顶层路径相减",
   "en": "SubtractTopPath",
   "group": "path",
   "ui": false
  },
  {
   "id": "p062",
   "file": "p062_TransformPoints.jsx",
   "name": "精确变换锚点",
   "en": "TransformPoints",
   "group": "path",
   "ui": true
  },
  {
   "id": "p063",
   "file": "p063_TriangleMaker.jsx",
   "name": "三角形绘制",
   "en": "TriangleMaker",
   "group": "path",
   "ui": true
  },
  {
   "id": "p064",
   "file": "p064_TrimMasks.jsx",
   "name": "批量裁切蒙版",
   "en": "TrimMasks",
   "group": "path",
   "ui": false
  },
  {
   "id": "p065",
   "file": "p065_TrimOpenEnds.jsx",
   "name": "开放路径修剪",
   "en": "TrimOpenEnds",
   "group": "path",
   "ui": false
  },
  {
   "id": "p066",
   "file": "p066_AverageStrokesWidth.jsx",
   "name": "描边宽度平均",
   "en": "AverageStrokesWidth",
   "group": "stroke",
   "ui": false
  },
  {
   "id": "p067",
   "file": "p067_MakeTrappingStroke.jsx",
   "name": "补漏白描边",
   "en": "MakeTrappingStroke",
   "group": "stroke",
   "ui": true
  },
  {
   "id": "p068",
   "file": "p068_RandomStrokeWidth.jsx",
   "name": "随机描边宽度",
   "en": "RandomStrokeWidth",
   "group": "stroke",
   "ui": true
  },
  {
   "id": "p069",
   "file": "p069_StrokesWeightDown.jsx",
   "name": "描边减细",
   "en": "StrokesWeightDown",
   "group": "stroke",
   "ui": true
  },
  {
   "id": "p070",
   "file": "p070_StrokesWeightUp.jsx",
   "name": "描边加粗",
   "en": "StrokesWeightUp",
   "group": "stroke",
   "ui": true
  },
  {
   "id": "p071",
   "file": "p071_AlignTextBaseline.jsx",
   "name": "文本基线对齐",
   "en": "AlignTextBaseline",
   "group": "text",
   "ui": true
  },
  {
   "id": "p072",
   "file": "p072_InsertText.jsx",
   "name": "文本插入定位",
   "en": "InsertText",
   "group": "text",
   "ui": true
  },
  {
   "id": "p073",
   "file": "p073_MultiEditText.jsx",
   "name": "批量改文字",
   "en": "MultiEditText",
   "group": "text",
   "ui": true
  },
  {
   "id": "p074",
   "file": "p074_RenameLayerAsText.jsx",
   "name": "图层按文字重命名",
   "en": "RenameLayerAsText",
   "group": "text",
   "ui": true
  },
  {
   "id": "p075",
   "file": "p075_ReplaceFormattedText.jsx",
   "name": "无格式粘贴",
   "en": "ReplaceFormattedText",
   "group": "text",
   "ui": false
  },
  {
   "id": "p076",
   "file": "p076_TextBlock.jsx",
   "name": "点文本转段落文本",
   "en": "TextBlock",
   "group": "text",
   "ui": true
  },
  {
   "id": "p077",
   "file": "p077_ToggleTextBold.jsx",
   "name": "切换粗体",
   "en": "ToggleTextBold",
   "group": "text",
   "ui": false
  },
  {
   "id": "p078",
   "file": "p078_ToggleTextItalic.jsx",
   "name": "切换斜体",
   "en": "ToggleTextItalic",
   "group": "text",
   "ui": false
  },
  {
   "id": "p079",
   "file": "p079_ToggleTextStrikethrough.jsx",
   "name": "切换删除线",
   "en": "ToggleTextStrikethrough",
   "group": "text",
   "ui": false
  },
  {
   "id": "p080",
   "file": "p080_ToggleTextUnderline.jsx",
   "name": "切换下划线",
   "en": "ToggleTextUnderline",
   "group": "text",
   "ui": false
  },
  {
   "id": "p081",
   "file": "p081_BatchRenamer.jsx",
   "name": "批量重命名",
   "en": "BatchRenamer",
   "group": "name",
   "ui": true
  },
  {
   "id": "p082",
   "file": "p082_MoveToGroup.jsx",
   "name": "移入相邻编组",
   "en": "MoveToGroup",
   "group": "name",
   "ui": true
  },
  {
   "id": "p083",
   "file": "p083_NamedItemsFinder.jsx",
   "name": "按名称查找对象",
   "en": "NamedItemsFinder",
   "group": "name",
   "ui": true
  },
  {
   "id": "p084",
   "file": "p084_ObjectsCounter.jsx",
   "name": "对象计数",
   "en": "ObjectsCounter",
   "group": "name",
   "ui": false
  },
  {
   "id": "p085",
   "file": "p085_RememberSelectionLayers.jsx",
   "name": "选区记忆恢复",
   "en": "RememberSelectionLayers",
   "group": "name",
   "ui": true
  },
  {
   "id": "p086",
   "file": "p086_RenameItems.jsx",
   "name": "对象批量重命名",
   "en": "RenameItems",
   "group": "name",
   "ui": true
  },
  {
   "id": "p087",
   "file": "p087_SelectAllLayersAbove.jsx",
   "name": "选择上方所有图层",
   "en": "SelectAllLayersAbove",
   "group": "name",
   "ui": false
  },
  {
   "id": "p088",
   "file": "p088_SelectAllLayersBelow.jsx",
   "name": "选择下方所有图层",
   "en": "SelectAllLayersBelow",
   "group": "name",
   "ui": false
  },
  {
   "id": "p089",
   "file": "p089_ShowObjectNames.jsx",
   "name": "显示对象名称",
   "en": "ShowObjectNames",
   "group": "name",
   "ui": true
  },
  {
   "id": "p090",
   "file": "p090_ShowObjectNames_FontPicker.jsx",
   "name": "显示对象名(选字体)",
   "en": "ShowObjectNames-FontPicker",
   "group": "name",
   "ui": true
  },
  {
   "id": "p091",
   "file": "p091_SortLayerItems.jsx",
   "name": "图层内按名排序",
   "en": "SortLayerItems",
   "group": "name",
   "ui": true
  },
  {
   "id": "p092",
   "file": "p092_SwapObjects.jsx",
   "name": "对象位置互换",
   "en": "SwapObjects",
   "group": "name",
   "ui": true
  },
  {
   "id": "p093",
   "file": "p093_BatchTrace.jsx",
   "name": "批量图像描摹",
   "en": "BatchTrace",
   "group": "file",
   "ui": true
  },
  {
   "id": "p094",
   "file": "p094_DocumentSwitcher.jsx",
   "name": "文档快速切换",
   "en": "DocumentSwitcher",
   "group": "file",
   "ui": true
  },
  {
   "id": "p095",
   "file": "p095_Export_selection_as_AI.jsx",
   "name": "选区导出 AI",
   "en": "Export-selection-as-AI",
   "group": "file",
   "ui": true
  },
  {
   "id": "p096",
   "file": "p096_ExportToDXF.jsx",
   "name": "导出 DXF",
   "en": "ExportToDXF",
   "group": "file",
   "ui": true
  },
  {
   "id": "p097",
   "file": "p097_FileVersionInformer.jsx",
   "name": "文件版本信息",
   "en": "FileVersionInformer",
   "group": "file",
   "ui": true
  },
  {
   "id": "p098",
   "file": "p098_PlaceSymbols.jsx",
   "name": "符号置入画布",
   "en": "PlaceSymbols",
   "group": "file",
   "ui": true
  },
  {
   "id": "p099",
   "file": "p099_SaveAllDocs.jsx",
   "name": "保存全部文档",
   "en": "SaveAllDocs",
   "group": "file",
   "ui": false
  },
  {
   "id": "p100",
   "file": "p100_ChangeOpacity.jsx",
   "name": "不透明度调整",
   "en": "ChangeOpacity",
   "group": "xform",
   "ui": true
  },
  {
   "id": "p101",
   "file": "p101_MakeNumbersSequence.jsx",
   "name": "数字序列填充",
   "en": "MakeNumbersSequence",
   "group": "xform",
   "ui": true
  },
  {
   "id": "p102",
   "file": "p102_Rescale.jsx",
   "name": "自动缩放到尺寸",
   "en": "Rescale",
   "group": "xform",
   "ui": true
  },
  {
   "id": "p103",
   "file": "p103_ResizeOnLargerSide.jsx",
   "name": "按长边缩放",
   "en": "ResizeOnLargerSide",
   "group": "xform",
   "ui": false
  },
  {
   "id": "p104",
   "file": "p104_ResizeToSize.jsx",
   "name": "缩放到指定尺寸",
   "en": "ResizeToSize",
   "group": "xform",
   "ui": true
  },
  {
   "id": "p105",
   "file": "p105_Zoom_and_center.jsx",
   "name": "缩放并居中",
   "en": "Zoom-and-center",
   "group": "xform",
   "ui": true
  }
 ]
};

var wms_layers = [];

var lyr_260620_LoaTruyenThanhPhuongNamTrieu_modified_modified_0 = new ol.layer.Image({
        opacity: 1,
        
    title: '260620_LoaTruyenThanhPhuongNamTrieu_modified_modified<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/260620_LoaTruyenThanhPhuongNamTrieu_modified_modified_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11879642.496702, 2376760.989528, 11886339.490492, 2386126.484137]
        })
    });
var format_ggmapta__2_1 = new ol.format.GeoJSON();
var features_ggmapta__2_1 = format_ggmapta__2_1.readFeatures(json_ggmapta__2_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ggmapta__2_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ggmapta__2_1.addFeatures(features_ggmapta__2_1);
var lyr_ggmapta__2_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ggmapta__2_1, 
                style: style_ggmapta__2_1,
                popuplayertitle: 'ggmap — ta__2',
                interactive: true,
                title: '<img src="styles/legend/ggmapta__2_1.png" /> ggmap — ta__2'
            });
var format_Calculated_2 = new ol.format.GeoJSON();
var features_Calculated_2 = format_Calculated_2.readFeatures(json_Calculated_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Calculated_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Calculated_2.addFeatures(features_Calculated_2);
var lyr_Calculated_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Calculated_2, 
                style: style_Calculated_2,
                popuplayertitle: 'Calculated',
                interactive: true,
                title: '<img src="styles/legend/Calculated_2.png" /> Calculated'
            });

lyr_260620_LoaTruyenThanhPhuongNamTrieu_modified_modified_0.setVisible(true);lyr_ggmapta__2_1.setVisible(true);lyr_Calculated_2.setVisible(true);
var layersList = [lyr_260620_LoaTruyenThanhPhuongNamTrieu_modified_modified_0,lyr_ggmapta__2_1,lyr_Calculated_2];
lyr_ggmapta__2_1.set('fieldAliases', {'fid': 'fid', 'gg map': 'gg map', });
lyr_Calculated_2.set('fieldAliases', {'fid': 'fid', 'gg map': 'gg map', 'gmap_link': 'gmap_link', });
lyr_ggmapta__2_1.set('fieldImages', {'fid': '', 'gg map': '', });
lyr_Calculated_2.set('fieldImages', {'fid': '', 'gg map': '', 'gmap_link': '', });
lyr_ggmapta__2_1.set('fieldLabels', {'fid': 'no label', 'gg map': 'no label', });
lyr_Calculated_2.set('fieldLabels', {'fid': 'no label', 'gg map': 'no label', 'gmap_link': 'no label', });
lyr_Calculated_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
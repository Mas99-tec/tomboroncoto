var wms_layers = [];


        var lyr_BingSatelite_0 = new ol.layer.Tile({
            'title': 'Bing Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://ecn.t3.tiles.virtualearth.net/tiles/a{q}.jpeg?g=0&dir=dir_n'
            })
        });
var format_Tomboroncotobrutes_1 = new ol.format.GeoJSON();
var features_Tomboroncotobrutes_1 = format_Tomboroncotobrutes_1.readFeatures(json_Tomboroncotobrutes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tomboroncotobrutes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tomboroncotobrutes_1.addFeatures(features_Tomboroncotobrutes_1);
var lyr_Tomboroncotobrutes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tomboroncotobrutes_1, 
                style: style_Tomboroncotobrutes_1,
                popuplayertitle: 'Tomboroncoto brutes',
                interactive: false,
                title: '<img src="styles/legend/Tomboroncotobrutes_1.png" /> Tomboroncoto brutes'
            });

lyr_BingSatelite_0.setVisible(true);lyr_Tomboroncotobrutes_1.setVisible(true);
var layersList = [lyr_BingSatelite_0,lyr_Tomboroncotobrutes_1];
lyr_Tomboroncotobrutes_1.set('fieldAliases', {'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHand': 'EntityHand', 'Text': 'Text', });
lyr_Tomboroncotobrutes_1.set('fieldImages', {'Layer': 'TextEdit', 'PaperSpace': 'CheckBox', 'SubClasses': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHand': 'TextEdit', 'Text': 'TextEdit', });
lyr_Tomboroncotobrutes_1.set('fieldLabels', {'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHand': 'no label', 'Text': 'no label', });
lyr_Tomboroncotobrutes_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
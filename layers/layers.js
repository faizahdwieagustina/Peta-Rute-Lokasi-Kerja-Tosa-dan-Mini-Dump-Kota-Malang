var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_ShpKotaMalang_1 = new ol.format.GeoJSON();
var features_ShpKotaMalang_1 = format_ShpKotaMalang_1.readFeatures(json_ShpKotaMalang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ShpKotaMalang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ShpKotaMalang_1.addFeatures(features_ShpKotaMalang_1);
var lyr_ShpKotaMalang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ShpKotaMalang_1, 
                style: style_ShpKotaMalang_1,
                popuplayertitle: 'Shp Kota Malang',
                interactive: false,
                title: '<img src="styles/legend/ShpKotaMalang_1.png" /> Shp Kota Malang'
            });
var format_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2 = new ol.format.GeoJSON();
var features_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2 = format_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.readFeatures(json_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.addFeatures(features_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2);
var lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2, 
                style: style_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2,
                popuplayertitle: 'Peta Persebaran Rute Lokasi Kerja Pengemudi Tosa dan Mini Dump ',
                interactive: true,
    title: 'Peta Persebaran Rute Lokasi Kerja Pengemudi Tosa dan Mini Dump <br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_0.png" /> Jl.Ade Irma Suryani, Jl.S.W Pranoto, Jl.Agus Salim, Jl.Merdeka (Utara,Selatan,Barat,Timur), Jl.Aries Munandar, Jl.Arif Rahman Hakim, dan Jl.Kauman<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_1.png" /> Jl.Ahmad Yani Utara dan Selatan<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_2.png" /> Jl.Balearjosari<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_3.png" /> Jl.Bandung, Jl.Bogor, dan Jl.Jakarta<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_4.png" /> Jl.Besar Ijen, Jl.Simpang Ijen, Jl.Pahlawan Trip, dan Jl.Surabaya<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_5.png" /> Jl.Bingkil, Jl.Susanto, Jl.Peltu Sujono, Jl.Kol Sugiono, Jl.Sartono S.H, Jl.Irian Jaya, Jl.Halmahera<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_6.png" /> Jl.Borobudur dan Jl.Soekarno Hatta<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_7.png" /> Jl.Borobudur, Jl.Seokarno Hatta Indah, dan Jl.Seokarno Hatta<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_8.png" /> Jl.Brigjend Slamet Riadi,Jl.Bromo,Jl.Buring,Jl.Merapi,Jl.Merbabu,dan Jl.Guntur<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_9.png" /> Jl.Bungur Melati<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_10.png" /> Jl.Bungur Melati,Jl.Borobudur,Jl.Soekarno Hatta,Jl.Tlogomas,Jl.MT.Hariyono,Jl.Gajahyana,Jl.Sigura-gura,Jl.Veteran,Jl.Jakarta,Jl.Bandung,Jl.Bogor<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_11.png" /> Jl.Ciliwung<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_12.png" /> Jl.Danau Toba, Jl.Danau Kerinci Raya, Jl.Ranugrati, Jl.Raya Sawojajar<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_13.png" /> Jl.Gajayana<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_14.png" /> Jl.Galunggung,Jl.Raya Tidar,Jl.Terusan Dieng, dan Jl.Raya Lansep<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_15.png" /> Jl.Ir.H.Juanda, Jl.Kebalen Wetan, Jl.Muharto, Jl.Puntodewo<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_16.png" /> Jl.Jaksa  Agung dan Jl.Jenderal Basuki  Rahmat<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_17.png" /> Jl.Jaksa Agung, Jl.Diponegoro, dan Jl.Jendral Basuki Rahmat<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_18.png" /> Jl.K.Ageng Gribig dan Jl.Danau Toba<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_19.png" /> Jl.Kaliurang, Jl.Sarangan, Jl.Mawar, Jl.Bungur, Jl.Melati, dan Jl.Cengger Ayam<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_20.png" /> Jl.Kawi<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_21.png" /> Jl.Ki Ageng Gribig, Jl.Muharto,Jl.Mayjen Sungkono<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_22.png" /> Jl.Ki Ageng Gribig, Jl.Raya Madyopuro, Jl.Raya Cemorokandang<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_23.png" /> Jl.Klayatan 3, Jl.Kemantren, Jl. Pelabuhan Tj.Perak, Jl.Pelabuhan Tj.Emas, Jl.Raya Tebo Selatan, Jl.Raya Mulyorejo, Jl.Rawisari<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_24.png" /> Jl.Klayatan gang 3, Jl.S.Supriadi (ke Jembatan Ngaglik)<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_25.png" /> Jl.Klayatan gang 3, Jl.S.Supriadi (ke perbatasan Kota)<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_26.png" /> Jl.L A Sucipto, Jl.Sunandar Priyo Sudarmo ,Jl. Letjen S Parman, Jl. Letjen Sutoyo, Jl. Tumenggung Suryo,jln Raden Panji Suroso, jln Raden Intan, Jl Balearjosari dan Jl A Yani utara dan selatan<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_27.png" /> Jl.Laksana Martadinata dan Jl.Gatot Subroto<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_28.png" /> Jl.Laksda Adi Sucipto<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_29.png" /> Jl.Letjen Sutoyo<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_30.png" /> Jl.Letjend S.Parman<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_31.png" /> Jl.Lowokdoro, Jl.Raya Gadang,Jl.Karel Satsui Tubun, Jl.Kolonel Sugiono<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_32.png" /> Jl.M.T Haryono<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_33.png" /> Jl.Majapahit, Jl.Kahuripan, Jl.Tugu, Jl.Suropati, Jl.Kertanegara, Jl.Sultan Agung, Jl.Ronggo Wasito, Jl.Trunojoyo, Jl.Pajajaran, Jl.Pattimura<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_34.png" /> Jl.Mayjen Sungkono dan Jl.Raya Tlogowaru<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_35.png" /> Jl.Merdeka, Jl.Kauman, Jl.Arif Rahmat Hakim, Jl.SW.Pranoto, Jl,Hasyim Ashari, Jl.Agus Salim, Jl.Zainal Arifin, Jl.KH,Ahmad Dahlan<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_36.png" /> Jl.Panglima Sudirman, Jl.Untung Suropati Utara Selatan, Jl.Urip Sumoharjo, Jl. Terusan Kesatrian<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_37.png" /> Jl.Panglima Sudirman, Jl.Urip Sumoharjo, dan Jl.Mayjen.M.Wiyono<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_38.png" /> Jl.Panglima Sudirman, Jl.Urip Sumoharjo, Jl.Mayjen.M.Wiyono, Jl.Danau Toba,Jl.Ki Ageng Gribig, Jl.Gatot Subroto, dan Jl.Laksamana Martadinata<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_39.png" /> Jl.Pasar Besar, Jl.Kyai Tamin, Jl.Prof.Moh.Yamin, Jl.Ade Irma Suryani, Jl.Sersan Harun, Jl.Sutan Syahrir<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_40.png" /> Jl.Patimura, Jl.Cokroaminoto, Jl.Kartini, dan Jl.Dr.Cipto<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_41.png" /> Jl.Raden Intan<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_42.png" /> Jl.Raden Panji Suroso<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_43.png" /> Jl.Raya Langsep,Jl.I.r. Rais, Jl.Galunggung<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_44.png" /> Jl.Semeru<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_45.png" /> Jl.Seokarno Hatta dan Jl.Mayjend Panjaitan<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_46.png" /> Jl.Sigura-gura dan Jl.Veteran<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_47.png" /> Jl.Simpang Ijen<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_48.png" /> Jl.Simpang Panji Suroso<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_49.png" /> Jl.Soekarno Hatta, Jl.MT Haryono, dan Jl.Tlogomas<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_50.png" /> Jl.Sulfat<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_51.png" /> Jl.Sunandar Priyo Sudarmo<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_52.png" /> Jl.Supriadi, Jl. Karel Satsui Tubun, Jl.Klayatan gg 3<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_53.png" /> Jl.Susanto, Jl.Niaga, Jl..Sonokeling, Jl.Janti Barat, Jl. Bingkil, Jl.Halmahera, Jl.Peltu Sujono, Jl.S.Supriadi, Jl.Raya Walet,Jl.Merpati, Jl,Rajawali<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_54.png" /> Jl.Sutan Syahrir, Jl.Nusakambangan, dan Jl.Sulawesi<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_55.png" /> Jl.Tebo Utara, Jl.Bandulan, Jl.Jupri, Jl.Raya Langsep,Jl.I.R.Rais<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_56.png" /> Jl.Tlogomas<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_57.png" /> Jl.Tugu. Jl.Diponegoro, Jl.Gajahmada, Jl.Trunojoyo, dan Jl.Sultan Agung<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_58.png" /> Jl.Tumenggung Suryo<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_59.png" /> Jl.Veteran, Jl.Cianjur, Jl.Bogor, Jl.Bandung, Jl.Garut, dan Jl.Jakarta<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_60.png" /> Jl.W.R.Supratman<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_61.png" /> Jl.W.R.Supratman, Jl.Sunandar Priyo Sudarmo, Jl.Sulfat, Jl.L.A Sucipto,Jl.Ciliwung, Jl.Letjen Sutoyo,Jl.Letjend S.Parman,Jl.Ahmad Yani, Jl.Raden Intan, dan Jl.Simpang Panji Suroso<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_62.png" /> Keseluruhan Jalan Wilayah 10<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_63.png" /> Keseluruhan Jalan Wilayah 7<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_64.png" /> Keseluruhan Jalan Wilayah 9<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_65.png" /> Mencakup Keseluruhan Jalan Wilayah 3<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_66.png" /> Mencakup Keseluruhan Jalan Wilayah 5<br />\
    <img src="styles/legend/PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2_67.png" /> Mencakup Keseluruhan Jalan Wilayah 6<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_ShpKotaMalang_1.setVisible(true);lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_ShpKotaMalang_1,lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2];
lyr_ShpKotaMalang_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', });
lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.set('fieldAliases', {'Id': 'Id', 'Nama': 'Nama', 'Pengemudi': 'Pengemudi', 'Wilayah': 'Wilayah', 'Lokasi_Krj': 'Lokasi_Krj', 'Pelayanan': 'Pelayanan', 'Jarak_temp': 'Jarak_temp', });
lyr_ShpKotaMalang_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', });
lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.set('fieldImages', {'Id': 'Range', 'Nama': 'TextEdit', 'Pengemudi': 'TextEdit', 'Wilayah': 'TextEdit', 'Lokasi_Krj': 'TextEdit', 'Pelayanan': 'TextEdit', 'Jarak_temp': 'TextEdit', });
lyr_ShpKotaMalang_1.set('fieldLabels', {'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'no label', });
lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.set('fieldLabels', {'Id': 'hidden field', 'Nama': 'inline label - always visible', 'Pengemudi': 'inline label - always visible', 'Wilayah': 'inline label - always visible', 'Lokasi_Krj': 'inline label - always visible', 'Pelayanan': 'inline label - always visible', 'Jarak_temp': 'inline label - always visible', });
lyr_PetaPersebaranRuteLokasiKerjaPengemudiTosadanMiniDump_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
goog.provide('tldraw.ui.shape');
tldraw.ui.shape.color_map = cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"orange","orange",73816386),new cljs.core.Keyword(null,"light-red","light-red",233450434),new cljs.core.Keyword(null,"light-violet","light-violet",1924672419),new cljs.core.Keyword(null,"white","white",-483998618),new cljs.core.Keyword(null,"yellow","yellow",-881035449),new cljs.core.Keyword(null,"green","green",-945526839),new cljs.core.Keyword(null,"violet","violet",-1351470549),new cljs.core.Keyword(null,"red","red",-969428204),new cljs.core.Keyword(null,"blue","blue",-622100620),new cljs.core.Keyword(null,"light-green","light-green",381195769),new cljs.core.Keyword(null,"light-blue","light-blue",-931755143),new cljs.core.Keyword(null,"grey","grey",1875582333),new cljs.core.Keyword(null,"black","black",1294279647)],[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#f97316",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#ea580c"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#fecaca",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#f87171"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#e4d6ff",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#c4b5fd"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#ffffff",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#d4d4d8"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#fbbf24",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#f59e0b"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#22c55e",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#16a34a"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#8b5cf6",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#7c3aed"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#ef4444",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#dc2626"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#3b82f6",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#2563eb"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#a3e635",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#84cc16"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#a5d8ff",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#74b9ff"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#a1a1aa",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#a1a1aa"], null),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"fill","fill",883462889),"#1d1d1d",new cljs.core.Keyword(null,"stroke","stroke",1741823555),"#1d1d1d"], null)]);
tldraw.ui.shape.default_color = new cljs.core.Keyword(null,"black","black",1294279647).cljs$core$IFn$_invoke$arity$1(tldraw.ui.shape.color_map);
tldraw.ui.shape.color = (function tldraw$ui$shape$color(kw){
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(tldraw.ui.shape.color_map,kw,tldraw.ui.shape.default_color);
});
tldraw.ui.shape.rectangle_shape = (function tldraw$ui$shape$rectangle_shape(props__21280__auto__){
var props25764 = uix.core.glue_args(props__21280__auto__);
var map__25768 = props25764;
var map__25768__$1 = cljs.core.__destructure_map(map__25768);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25768__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25764);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25894 = tldraw.ui.shape.rectangle_shape.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25894)){
var f__21195__auto___25895 = temp__5804__auto___25894;
(f__21195__auto___25895.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25895.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25895.call(null));
} else {
}
} else {
}

var map__25771 = shape;
var map__25771__$1 = cljs.core.__destructure_map(map__25771);
var map__25772 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25771__$1,new cljs.core.Keyword(null,"props","props",453281727));
var map__25772__$1 = cljs.core.__destructure_map(map__25772);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"color","color",1011675173));
var fill = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"fill","fill",883462889));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"size","size",1098693007));
var geo = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25772__$1,new cljs.core.Keyword(null,"geo","geo",-2054400503));
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25771__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25771__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var w = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25771__$1,new cljs.core.Keyword(null,"w","w",354169001));
var h = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25771__$1,new cljs.core.Keyword(null,"h","h",1109658740));
var c = (function (){var G__25775 = (function (){var or__5002__auto__ = color;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"black","black",1294279647);
}
})();
return (color.cljs$core$IFn$_invoke$arity$1 ? color.cljs$core$IFn$_invoke$arity$1(G__25775) : color.call(null,G__25775));
})();
var w__$1 = (function (){var or__5002__auto__ = w;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
var h__$1 = (function (){var or__5002__auto__ = h;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
var screen__$1 = tldraw.geometry.page__GT_screen(camera,x,y);
var sw = (w__$1 * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
var sh = (h__$1 * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return uix.compiler.aot._GT_el("rect",[{'y':new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen__$1),'rx':(0),'stroke':new cljs.core.Keyword(null,"stroke","stroke",1741823555).cljs$core$IFn$_invoke$arity$1(c),'fill':new cljs.core.Keyword(null,"fill","fill",883462889).cljs$core$IFn$_invoke$arity$1(c),'width':uix.compiler.attributes.keyword__GT_string(sw),'strokeWidth':(function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (1.5 * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),'x':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen__$1),'ry':(0),'height':uix.compiler.attributes.keyword__GT_string(sh)}],[]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25779 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25780 = tldraw.ui.shape.rectangle_shape;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25780);

try{if(((cljs.core.map_QMARK_(props25764)) || ((props25764 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25764)].join(''),"\n","(clojure.core/or (clojure.core/map? props25764) (clojure.core/nil? props25764))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25779);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.rectangle_shape.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.rectangle_shape,"tldraw.ui.shape/rectangle-shape");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25896 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25896.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25896.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.rectangle_shape,"",null,null) : sig__21204__auto___25896.call(null,tldraw.ui.shape.rectangle_shape,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.rectangle_shape,tldraw.ui.shape.rectangle_shape.displayName);

(tldraw.ui.shape.rectangle_shape.fast_refresh_signature = sig__21204__auto___25896);
} else {
}
} else {
}

tldraw.ui.shape.ellipse_shape = (function tldraw$ui$shape$ellipse_shape(props__21280__auto__){
var props25798 = uix.core.glue_args(props__21280__auto__);
var map__25799 = props25798;
var map__25799__$1 = cljs.core.__destructure_map(map__25799);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25799__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25798);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25897 = tldraw.ui.shape.ellipse_shape.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25897)){
var f__21195__auto___25898 = temp__5804__auto___25897;
(f__21195__auto___25898.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25898.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25898.call(null));
} else {
}
} else {
}

var map__25800 = shape;
var map__25800__$1 = cljs.core.__destructure_map(map__25800);
var map__25801 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"props","props",453281727));
var map__25801__$1 = cljs.core.__destructure_map(map__25801);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25801__$1,new cljs.core.Keyword(null,"color","color",1011675173));
var fill = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25801__$1,new cljs.core.Keyword(null,"fill","fill",883462889));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25801__$1,new cljs.core.Keyword(null,"size","size",1098693007));
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25800__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var c = (function (){var G__25802 = (function (){var or__5002__auto__ = color;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"black","black",1294279647);
}
})();
return (color.cljs$core$IFn$_invoke$arity$1 ? color.cljs$core$IFn$_invoke$arity$1(G__25802) : color.call(null,G__25802));
})();
var w = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(shape));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
var h = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(shape));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (100);
}
})();
var screen__$1 = tldraw.geometry.page__GT_screen(camera,x,y);
var sw = (w * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
var sh = (h * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
var cx = (new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen__$1) + (sw / (2)));
var cy = (new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen__$1) + (sh / (2)));
return uix.compiler.aot._GT_el("ellipse",[{'cx':uix.compiler.attributes.keyword__GT_string(cx),'cy':uix.compiler.attributes.keyword__GT_string(cy),'rx':(sw / (2)),'ry':(sh / (2)),'fill':((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(fill,new cljs.core.Keyword(null,"none","none",1333468478)))?"transparent":new cljs.core.Keyword(null,"fill","fill",883462889).cljs$core$IFn$_invoke$arity$1(c)),'stroke':new cljs.core.Keyword(null,"stroke","stroke",1741823555).cljs$core$IFn$_invoke$arity$1(c),'strokeWidth':(function (){var x__5087__auto__ = (1);
var y__5088__auto__ = (1.5 * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})()}],[]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25804 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25805 = tldraw.ui.shape.ellipse_shape;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25805);

try{if(((cljs.core.map_QMARK_(props25798)) || ((props25798 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25798)].join(''),"\n","(clojure.core/or (clojure.core/map? props25798) (clojure.core/nil? props25798))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25804);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.ellipse_shape.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.ellipse_shape,"tldraw.ui.shape/ellipse-shape");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25899 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25899.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25899.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.ellipse_shape,"",null,null) : sig__21204__auto___25899.call(null,tldraw.ui.shape.ellipse_shape,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.ellipse_shape,tldraw.ui.shape.ellipse_shape.displayName);

(tldraw.ui.shape.ellipse_shape.fast_refresh_signature = sig__21204__auto___25899);
} else {
}
} else {
}

tldraw.ui.shape.text_shape = (function tldraw$ui$shape$text_shape(props__21280__auto__){
var props25814 = uix.core.glue_args(props__21280__auto__);
var map__25816 = props25814;
var map__25816__$1 = cljs.core.__destructure_map(map__25816);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25816__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25814);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25900 = tldraw.ui.shape.text_shape.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25900)){
var f__21195__auto___25901 = temp__5804__auto___25900;
(f__21195__auto___25901.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25901.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25901.call(null));
} else {
}
} else {
}

var map__25817 = shape;
var map__25817__$1 = cljs.core.__destructure_map(map__25817);
var map__25818 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"props","props",453281727));
var map__25818__$1 = cljs.core.__destructure_map(map__25818);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"color","color",1011675173));
var text = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"text","text",-1790561697));
var size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"size","size",1098693007));
var font = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25818__$1,new cljs.core.Keyword(null,"font","font",-1506159249));
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25817__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var c = (function (){var G__25819 = (function (){var or__5002__auto__ = color;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"black","black",1294279647);
}
})();
return (color.cljs$core$IFn$_invoke$arity$1 ? color.cljs$core$IFn$_invoke$arity$1(G__25819) : color.call(null,G__25819));
})();
var t = (function (){var or__5002__auto__ = text;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return "";
}
})();
var w = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(shape));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (200);
}
})();
var h = (function (){var or__5002__auto__ = new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"props","props",453281727).cljs$core$IFn$_invoke$arity$1(shape));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return (40);
}
})();
var screen__$1 = tldraw.geometry.page__GT_screen(camera,x,y);
var sw = (w * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
var sh = (h * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
var font_size = (function (){var x__5087__auto__ = (12);
var y__5088__auto__ = ((16) * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
return uix.compiler.aot._GT_el("g",[null],[uix.compiler.aot._GT_el("rect",[{'x':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen__$1),'y':new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen__$1),'width':uix.compiler.attributes.keyword__GT_string(sw),'height':uix.compiler.attributes.keyword__GT_string(sh),'fill':"transparent",'stroke':"transparent"}],[]),uix.compiler.aot._GT_el("text",[{'x':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen__$1),'y':(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen__$1) + font_size),'fontSize':uix.compiler.attributes.keyword__GT_string(font_size),'fill':new cljs.core.Keyword(null,"fill","fill",883462889).cljs$core$IFn$_invoke$arity$1(c),'fontFamily':"system-ui, sans-serif"}],[t])]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25823 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25824 = tldraw.ui.shape.text_shape;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25824);

try{if(((cljs.core.map_QMARK_(props25814)) || ((props25814 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25814)].join(''),"\n","(clojure.core/or (clojure.core/map? props25814) (clojure.core/nil? props25814))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25823);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.text_shape.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.text_shape,"tldraw.ui.shape/text-shape");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25902 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25902.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25902.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.text_shape,"",null,null) : sig__21204__auto___25902.call(null,tldraw.ui.shape.text_shape,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.text_shape,tldraw.ui.shape.text_shape.displayName);

(tldraw.ui.shape.text_shape.fast_refresh_signature = sig__21204__auto___25902);
} else {
}
} else {
}

tldraw.ui.shape.arrow_shape = (function tldraw$ui$shape$arrow_shape(props__21280__auto__){
var props25835 = uix.core.glue_args(props__21280__auto__);
var map__25836 = props25835;
var map__25836__$1 = cljs.core.__destructure_map(map__25836);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25836__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25836__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25835);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25903 = tldraw.ui.shape.arrow_shape.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25903)){
var f__21195__auto___25904 = temp__5804__auto___25903;
(f__21195__auto___25904.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25904.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25904.call(null));
} else {
}
} else {
}

var map__25837 = shape;
var map__25837__$1 = cljs.core.__destructure_map(map__25837);
var map__25838 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25837__$1,new cljs.core.Keyword(null,"props","props",453281727));
var map__25838__$1 = cljs.core.__destructure_map(map__25838);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"color","color",1011675173));
var handles = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25838__$1,new cljs.core.Keyword(null,"handles","handles",-1061347879));
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25837__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25837__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var c = (function (){var G__25839 = (function (){var or__5002__auto__ = color;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"black","black",1294279647);
}
})();
return (color.cljs$core$IFn$_invoke$arity$1 ? color.cljs$core$IFn$_invoke$arity$1(G__25839) : color.call(null,G__25839));
})();
var hx = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(handles,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"start","start",-355208981),new cljs.core.Keyword(null,"x","x",2099068185)], null),(0));
var hy = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(handles,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"start","start",-355208981),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(0));
var hx2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(handles,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"end","end",-268185958),new cljs.core.Keyword(null,"x","x",2099068185)], null),(100));
var hy2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(handles,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"end","end",-268185958),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(100));
var start = tldraw.geometry.page__GT_screen(camera,(x + hx),(y + hy));
var end = tldraw.geometry.page__GT_screen(camera,(x + hx2),(y + hy2));
return uix.compiler.aot._GT_el("line",[{'x1':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(start),'y1':new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(start),'x2':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(end),'y2':new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(end),'stroke':new cljs.core.Keyword(null,"stroke","stroke",1741823555).cljs$core$IFn$_invoke$arity$1(c),'strokeWidth':(function (){var x__5087__auto__ = (2);
var y__5088__auto__ = ((2) * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),'strokeLinecap':"round"}],[]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25840 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25841 = tldraw.ui.shape.arrow_shape;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25841);

try{if(((cljs.core.map_QMARK_(props25835)) || ((props25835 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25835)].join(''),"\n","(clojure.core/or (clojure.core/map? props25835) (clojure.core/nil? props25835))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25840);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.arrow_shape.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.arrow_shape,"tldraw.ui.shape/arrow-shape");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25905 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25905.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25905.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.arrow_shape,"",null,null) : sig__21204__auto___25905.call(null,tldraw.ui.shape.arrow_shape,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.arrow_shape,tldraw.ui.shape.arrow_shape.displayName);

(tldraw.ui.shape.arrow_shape.fast_refresh_signature = sig__21204__auto___25905);
} else {
}
} else {
}

tldraw.ui.shape.draw_shape = (function tldraw$ui$shape$draw_shape(props__21280__auto__){
var props25854 = uix.core.glue_args(props__21280__auto__);
var map__25855 = props25854;
var map__25855__$1 = cljs.core.__destructure_map(map__25855);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25855__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25855__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25854);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25906 = tldraw.ui.shape.draw_shape.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25906)){
var f__21195__auto___25907 = temp__5804__auto___25906;
(f__21195__auto___25907.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25907.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25907.call(null));
} else {
}
} else {
}

var map__25856 = shape;
var map__25856__$1 = cljs.core.__destructure_map(map__25856);
var map__25857 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25856__$1,new cljs.core.Keyword(null,"props","props",453281727));
var map__25857__$1 = cljs.core.__destructure_map(map__25857);
var color = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"color","color",1011675173));
var points = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25857__$1,new cljs.core.Keyword(null,"points","points",-1486596883));
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25856__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25856__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var c = (function (){var G__25858 = (function (){var or__5002__auto__ = color;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return new cljs.core.Keyword(null,"black","black",1294279647);
}
})();
return (color.cljs$core$IFn$_invoke$arity$1 ? color.cljs$core$IFn$_invoke$arity$1(G__25858) : color.call(null,G__25858));
})();
var pts = (function (){var or__5002__auto__ = points;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})();
var d = ((cljs.core.seq(pts))?["M ",clojure.string.join.cljs$core$IFn$_invoke$arity$2(" L ",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__25863){
var vec__25864 = p__25863;
var px = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864,(0),null);
var py = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__25864,(1),null);
var s = tldraw.geometry.page__GT_screen(camera,(x + px),(y + py));
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(s)),",",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(s))].join('');
}),pts))].join(''):null);
if(cljs.core.truth_(d)){
return uix.compiler.aot._GT_el("path",[{'d':uix.compiler.attributes.keyword__GT_string(d),'fill':"none",'stroke':new cljs.core.Keyword(null,"stroke","stroke",1741823555).cljs$core$IFn$_invoke$arity$1(c),'strokeWidth':(function (){var x__5087__auto__ = (2);
var y__5088__auto__ = ((2) * new cljs.core.Keyword(null,"z","z",-789527183).cljs$core$IFn$_invoke$arity$1(camera));
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})(),'strokeLinecap':"round",'strokeLinejoin':"round"}],[]);
} else {
return null;
}
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25867 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25868 = tldraw.ui.shape.draw_shape;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25868);

try{if(((cljs.core.map_QMARK_(props25854)) || ((props25854 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25854)].join(''),"\n","(clojure.core/or (clojure.core/map? props25854) (clojure.core/nil? props25854))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25867);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.draw_shape.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.draw_shape,"tldraw.ui.shape/draw-shape");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25908 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25908.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25908.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.draw_shape,"",null,null) : sig__21204__auto___25908.call(null,tldraw.ui.shape.draw_shape,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.draw_shape,tldraw.ui.shape.draw_shape.displayName);

(tldraw.ui.shape.draw_shape.fast_refresh_signature = sig__21204__auto___25908);
} else {
}
} else {
}

tldraw.ui.shape.selection_box = (function tldraw$ui$shape$selection_box(props__21280__auto__){
var props25870 = uix.core.glue_args(props__21280__auto__);
var map__25871 = props25870;
var map__25871__$1 = cljs.core.__destructure_map(map__25871);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25871__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25871__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25870);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25909 = tldraw.ui.shape.selection_box.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25909)){
var f__21195__auto___25910 = temp__5804__auto___25909;
(f__21195__auto___25910.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25910.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25910.call(null));
} else {
}
} else {
}

var bounds = tldraw.geometry.shape_bounds_screen(camera,shape);
return uix.compiler.aot._GT_el("rect",[{'y':(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(bounds) - (2)),'rx':(1),'stroke':"#3b82f6",'fill':"none",'width':(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(bounds) + (4)),'style':{'pointerEvents':"none"},'strokeWidth':(2),'strokeDasharray':"4 2",'x':(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(bounds) - (2)),'height':(new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(bounds) + (4))}],[]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25872 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25873 = tldraw.ui.shape.selection_box;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25873);

try{if(((cljs.core.map_QMARK_(props25870)) || ((props25870 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25870)].join(''),"\n","(clojure.core/or (clojure.core/map? props25870) (clojure.core/nil? props25870))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25872);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.selection_box.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.selection_box,"tldraw.ui.shape/selection-box");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25911 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25911.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25911.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.selection_box,"",null,null) : sig__21204__auto___25911.call(null,tldraw.ui.shape.selection_box,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.selection_box,tldraw.ui.shape.selection_box.displayName);

(tldraw.ui.shape.selection_box.fast_refresh_signature = sig__21204__auto___25911);
} else {
}
} else {
}

tldraw.ui.shape.brush_box = (function tldraw$ui$shape$brush_box(props__21280__auto__){
var props25878 = uix.core.glue_args(props__21280__auto__);
var map__25879 = props25878;
var map__25879__$1 = cljs.core.__destructure_map(map__25879);
var brush = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,new cljs.core.Keyword(null,"brush","brush",498034117));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25879__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25878);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25912 = tldraw.ui.shape.brush_box.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25912)){
var f__21195__auto___25913 = temp__5804__auto___25912;
(f__21195__auto___25913.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25913.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25913.call(null));
} else {
}
} else {
}

if(cljs.core.truth_(brush)){
var map__25880 = brush;
var map__25880__$1 = cljs.core.__destructure_map(map__25880);
var map__25881 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25880__$1,new cljs.core.Keyword(null,"origin","origin",1037372088));
var map__25881__$1 = cljs.core.__destructure_map(map__25881);
var x = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25881__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var y = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25881__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var map__25882 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25880__$1,new cljs.core.Keyword(null,"current","current",-1088038603));
var map__25882__$1 = cljs.core.__destructure_map(map__25882);
var x__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25882__$1,new cljs.core.Keyword(null,"x","x",2099068185));
var bx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25882__$1,new cljs.core.Keyword(null,"bx","bx",690262736));
var y__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25882__$1,new cljs.core.Keyword(null,"y","y",-1757859776));
var by = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25882__$1,new cljs.core.Keyword(null,"by","by",30600856));
var min_x = (function (){var x__5090__auto__ = x__$1;
var y__5091__auto__ = bx;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var min_y = (function (){var x__5090__auto__ = y__$1;
var y__5091__auto__ = by;
return ((x__5090__auto__ < y__5091__auto__) ? x__5090__auto__ : y__5091__auto__);
})();
var max_x = (function (){var x__5087__auto__ = x__$1;
var y__5088__auto__ = bx;
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var max_y = (function (){var x__5087__auto__ = y__$1;
var y__5088__auto__ = by;
return ((x__5087__auto__ > y__5088__auto__) ? x__5087__auto__ : y__5088__auto__);
})();
var screen_origin = tldraw.geometry.page__GT_screen(camera,min_x,min_y);
var screen_size = tldraw.geometry.page__GT_screen(camera,max_x,max_y);
return uix.compiler.aot._GT_el("rect",[{'y':new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen_origin),'stroke':"#3b82f6",'fill':"rgba(59,130,246,0.1)",'width':(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen_size) - new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen_origin)),'style':{'pointerEvents':"none"},'strokeWidth':(1),'strokeDasharray':"4 2",'x':new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(screen_origin),'height':(new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen_size) - new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(screen_origin))}],[]);
} else {
return null;
}
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25883 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25884 = tldraw.ui.shape.brush_box;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25884);

try{if(((cljs.core.map_QMARK_(props25878)) || ((props25878 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25878)].join(''),"\n","(clojure.core/or (clojure.core/map? props25878) (clojure.core/nil? props25878))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25883);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.brush_box.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.brush_box,"tldraw.ui.shape/brush-box");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25914 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25914.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25914.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.brush_box,"",null,null) : sig__21204__auto___25914.call(null,tldraw.ui.shape.brush_box,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.brush_box,tldraw.ui.shape.brush_box.displayName);

(tldraw.ui.shape.brush_box.fast_refresh_signature = sig__21204__auto___25914);
} else {
}
} else {
}

tldraw.ui.shape.shape_component = (function tldraw$ui$shape$shape_component(props__21280__auto__){
var props25888 = uix.core.glue_args(props__21280__auto__);
var map__25889 = props25888;
var map__25889__$1 = cljs.core.__destructure_map(map__25889);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25889__$1,new cljs.core.Keyword(null,"shape","shape",1190694006));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25889__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__25889__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var ___21279__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props25888);
var f__21281__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___25915 = tldraw.ui.shape.shape_component.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___25915)){
var f__21195__auto___25916 = temp__5804__auto___25915;
(f__21195__auto___25916.cljs$core$IFn$_invoke$arity$0 ? f__21195__auto___25916.cljs$core$IFn$_invoke$arity$0() : f__21195__auto___25916.call(null));
} else {
}
} else {
}

if(cljs.core.truth_(shape)){
return uix.compiler.aot._GT_el("g",[{'key':new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(shape),'style':{'cursor':uix.compiler.attributes.keyword__GT_string((function (){var G__25890 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(shape);
var G__25890__$1 = (((G__25890 instanceof cljs.core.Keyword))?G__25890.fqn:null);
switch (G__25890__$1) {
case "text":
return "text";

break;
default:
return "default";

}
})())}}],[(function (){var G__25891 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(shape);
var G__25891__$1 = (((G__25891 instanceof cljs.core.Keyword))?G__25891.fqn:null);
switch (G__25891__$1) {
case "rectangle":
return uix.compiler.alpha.component_element(tldraw.ui.shape.rectangle_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

break;
case "ellipse":
return uix.compiler.alpha.component_element(tldraw.ui.shape.ellipse_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

break;
case "text":
return uix.compiler.alpha.component_element(tldraw.ui.shape.text_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

break;
case "arrow":
return uix.compiler.alpha.component_element(tldraw.ui.shape.arrow_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

break;
case "draw":
return uix.compiler.alpha.component_element(tldraw.ui.shape.draw_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

break;
default:
return uix.compiler.alpha.component_element(tldraw.ui.shape.rectangle_shape,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]);

}
})(),(cljs.core.truth_(selected)?uix.compiler.alpha.component_element(tldraw.ui.shape.selection_box,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[]):null)]);
} else {
return null;
}
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__25892 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__25893 = tldraw.ui.shape.shape_component;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__25893);

try{if(((cljs.core.map_QMARK_(props25888)) || ((props25888 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props25888)].join(''),"\n","(clojure.core/or (clojure.core/map? props25888) (clojure.core/nil? props25888))"].join('')));
}

return f__21281__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__25892);
}} else {
return f__21281__auto__();
}
});

(tldraw.ui.shape.shape_component.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.shape.shape_component,"tldraw.ui.shape/shape-component");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__21204__auto___25919 = globalThis.uix.dev.signature_BANG_();
(sig__21204__auto___25919.cljs$core$IFn$_invoke$arity$4 ? sig__21204__auto___25919.cljs$core$IFn$_invoke$arity$4(tldraw.ui.shape.shape_component,"",null,null) : sig__21204__auto___25919.call(null,tldraw.ui.shape.shape_component,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.shape.shape_component,tldraw.ui.shape.shape_component.displayName);

(tldraw.ui.shape.shape_component.fast_refresh_signature = sig__21204__auto___25919);
} else {
}
} else {
}


//# sourceMappingURL=tldraw.ui.shape.js.map

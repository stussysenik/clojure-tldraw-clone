goog.provide('tldraw.ui.canvas');
tldraw.ui.canvas.infinite_canvas = (function tldraw$ui$canvas$infinite_canvas(props__35713__auto__){
var props52445 = uix.core.glue_args(props__35713__auto__);
var map__52446 = props52445;
var map__52446__$1 = cljs.core.__destructure_map(map__52446);
var on_pointer_down = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"on-pointer-down","on-pointer-down",573334138));
var shapes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"shapes","shapes",1897594879));
var page_order = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"page-order","page-order",-2130105728));
var on_pointer_move = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"on-pointer-move","on-pointer-move",-775121695));
var selected = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"selected","selected",574897764));
var brush = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"brush","brush",498034117));
var on_wheel = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"on-wheel","on-wheel",-1971630708));
var on_pointer_up = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"on-pointer-up","on-pointer-up",385194000));
var camera = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__52446__$1,new cljs.core.Keyword(null,"camera","camera",-1190348585));
var ___35712__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props52445);
var f__35714__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___52455 = tldraw.ui.canvas.infinite_canvas.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___52455)){
var f__35628__auto___52456 = temp__5804__auto___52455;
(f__35628__auto___52456.cljs$core$IFn$_invoke$arity$0 ? f__35628__auto___52456.cljs$core$IFn$_invoke$arity$0() : f__35628__auto___52456.call(null));
} else {
}
} else {
}

var container_ref = uix.core.use_ref.cljs$core$IFn$_invoke$arity$1(null);
uix.hooks.alpha.use_effect.cljs$core$IFn$_invoke$arity$2((function (){
var temp__5804__auto__ = cljs.core.deref(container_ref);
if(cljs.core.truth_(temp__5804__auto__)){
var el = temp__5804__auto__;
var down = (function (e){
try{el.setPointerCapture(e.pointerId);
}catch (e52447){if((e52447 instanceof Error)){
var __52457 = e52447;
} else {
throw e52447;

}
}
e.preventDefault();

return (on_pointer_down.cljs$core$IFn$_invoke$arity$1 ? on_pointer_down.cljs$core$IFn$_invoke$arity$1(e) : on_pointer_down.call(null,e));
});
var move = (function (e){
e.preventDefault();

return (on_pointer_move.cljs$core$IFn$_invoke$arity$1 ? on_pointer_move.cljs$core$IFn$_invoke$arity$1(e) : on_pointer_move.call(null,e));
});
var up = (function (e){
e.preventDefault();

return (on_pointer_up.cljs$core$IFn$_invoke$arity$1 ? on_pointer_up.cljs$core$IFn$_invoke$arity$1(e) : on_pointer_up.call(null,e));
});
var wheel = (function (e){
e.preventDefault();

return (on_wheel.cljs$core$IFn$_invoke$arity$1 ? on_wheel.cljs$core$IFn$_invoke$arity$1(e) : on_wheel.call(null,e));
});
var touch_prevent = (function (e){
return e.preventDefault();
});
el.addEventListener("pointerdown",down);

el.addEventListener("pointermove",move);

el.addEventListener("pointerup",up);

el.addEventListener("wheel",wheel,({"passive": false}));

el.addEventListener("touchstart",touch_prevent,({"passive": false}));

el.addEventListener("touchmove",touch_prevent,({"passive": false}));

el.addEventListener("gesturestart",touch_prevent);

el.addEventListener("gesturechange",touch_prevent);

return (function (){
el.removeEventListener("pointerdown",down);

el.removeEventListener("pointermove",move);

el.removeEventListener("pointerup",up);

el.removeEventListener("wheel",wheel);

el.removeEventListener("touchstart",touch_prevent);

el.removeEventListener("touchmove",touch_prevent);

el.removeEventListener("gesturestart",touch_prevent);

return el.removeEventListener("gesturechange",touch_prevent);
});
} else {
return null;
}
}),[on_pointer_down,on_pointer_move,on_pointer_up,on_wheel]);

return uix.compiler.aot._GT_el("div",[{'ref':uix.compiler.attributes.keyword__GT_string(container_ref),'style':{'width':"100%",'height':"100%",'overflow':"hidden",'touchAction':"none",'cursor':uix.compiler.attributes.keyword__GT_string((function (){var G__52448 = new cljs.core.Keyword(null,"machine","machine",-1389886154).cljs$core$IFn$_invoke$arity$1(camera);
var G__52448__$1 = (((G__52448 instanceof cljs.core.Keyword))?G__52448.fqn:null);
switch (G__52448__$1) {
case "hand":
return "grab";

break;
case "draw-rect":
return "crosshair";

break;
default:
return "default";

}
})())}}],[uix.compiler.aot._GT_el("svg",[{'style':{'width':"100%",'height':"100%",'display':"block",'overflow':"visible"}}],[(function (){var iter__5480__auto__ = (function tldraw$ui$canvas$infinite_canvas_$_iter__52449(s__52450){
return (new cljs.core.LazySeq(null,(function (){
var s__52450__$1 = s__52450;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__52450__$1);
if(temp__5804__auto__){
var s__52450__$2 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(s__52450__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__52450__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__52452 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__52451 = (0);
while(true){
if((i__52451 < size__5479__auto__)){
var id = cljs.core._nth(c__5478__auto__,i__52451);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(shapes,id);
if(cljs.core.truth_(shape)){
cljs.core.chunk_append(b__52452,uix.compiler.alpha.component_element(tldraw.ui.shape.shape_component,[new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"key","key",-1516042587),id,new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera,new cljs.core.Keyword(null,"selected","selected",574897764),cljs.core.contains_QMARK_(selected,id)], null)],[]));

var G__52459 = (i__52451 + (1));
i__52451 = G__52459;
continue;
} else {
var G__52460 = (i__52451 + (1));
i__52451 = G__52460;
continue;
}
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__52452),tldraw$ui$canvas$infinite_canvas_$_iter__52449(cljs.core.chunk_rest(s__52450__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__52452),null);
}
} else {
var id = cljs.core.first(s__52450__$2);
var shape = cljs.core.get.cljs$core$IFn$_invoke$arity$2(shapes,id);
if(cljs.core.truth_(shape)){
return cljs.core.cons(uix.compiler.alpha.component_element(tldraw.ui.shape.shape_component,[new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"key","key",-1516042587),id,new cljs.core.Keyword(null,"shape","shape",1190694006),shape,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera,new cljs.core.Keyword(null,"selected","selected",574897764),cljs.core.contains_QMARK_(selected,id)], null)],[]),tldraw$ui$canvas$infinite_canvas_$_iter__52449(cljs.core.rest(s__52450__$2)));
} else {
var G__52461 = cljs.core.rest(s__52450__$2);
s__52450__$1 = G__52461;
continue;
}
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(page_order);
})(),uix.compiler.alpha.component_element(tldraw.ui.shape.brush_box,[new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"brush","brush",498034117),brush,new cljs.core.Keyword(null,"camera","camera",-1190348585),camera], null)],[])])]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__52453 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__52454 = tldraw.ui.canvas.infinite_canvas;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__52454);

try{if(((cljs.core.map_QMARK_(props52445)) || ((props52445 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props52445)].join(''),"\n","(clojure.core/or (clojure.core/map? props52445) (clojure.core/nil? props52445))"].join('')));
}

return f__35714__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__52453);
}} else {
return f__35714__auto__();
}
});

(tldraw.ui.canvas.infinite_canvas.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.canvas.infinite_canvas,"tldraw.ui.canvas/infinite-canvas");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__35637__auto___52462 = globalThis.uix.dev.signature_BANG_();
(sig__35637__auto___52462.cljs$core$IFn$_invoke$arity$4 ? sig__35637__auto___52462.cljs$core$IFn$_invoke$arity$4(tldraw.ui.canvas.infinite_canvas,"(uix/use-ref nil)(hooks/use-effect (fn [] (when-let [el (clojure.core/deref container-ref)] (let [down (fn [e] (try (.setPointerCapture el (.-pointerId e)) (catch js/Error _)) (.preventDefault e) (on-pointer-down e)) move (fn [e] (.preventDefault e) (on-pointer-move e)) up (fn [e] (.preventDefault e) (on-pointer-up e)) wheel (fn [e] (.preventDefault e) (on-wheel e)) touch-prevent (fn [e] (.preventDefault e))] (.addEventListener el \"pointerdown\" down) (.addEventListener el \"pointermove\" move) (.addEventListener el \"pointerup\" up) (.addEventListener el \"wheel\" wheel {:passive false}) (.addEventListener el \"touchstart\" touch-prevent {:passive false}) (.addEventListener el \"touchmove\" touch-prevent {:passive false}) (.addEventListener el \"gesturestart\" touch-prevent) (.addEventListener el \"gesturechange\" touch-prevent) (fn [] (.removeEventListener el \"pointerdown\" down) (.removeEventListener el \"pointermove\" move) (.removeEventListener el \"pointerup\" up) (.removeEventListener el \"wheel\" wheel) (.removeEventListener el \"touchstart\" touch-prevent) (.removeEventListener el \"touchmove\" touch-prevent) (.removeEventListener el \"gesturestart\" touch-prevent) (.removeEventListener el \"gesturechange\" touch-prevent))))) [on-pointer-down on-pointer-move on-pointer-up on-wheel])",null,null) : sig__35637__auto___52462.call(null,tldraw.ui.canvas.infinite_canvas,"(uix/use-ref nil)(hooks/use-effect (fn [] (when-let [el (clojure.core/deref container-ref)] (let [down (fn [e] (try (.setPointerCapture el (.-pointerId e)) (catch js/Error _)) (.preventDefault e) (on-pointer-down e)) move (fn [e] (.preventDefault e) (on-pointer-move e)) up (fn [e] (.preventDefault e) (on-pointer-up e)) wheel (fn [e] (.preventDefault e) (on-wheel e)) touch-prevent (fn [e] (.preventDefault e))] (.addEventListener el \"pointerdown\" down) (.addEventListener el \"pointermove\" move) (.addEventListener el \"pointerup\" up) (.addEventListener el \"wheel\" wheel {:passive false}) (.addEventListener el \"touchstart\" touch-prevent {:passive false}) (.addEventListener el \"touchmove\" touch-prevent {:passive false}) (.addEventListener el \"gesturestart\" touch-prevent) (.addEventListener el \"gesturechange\" touch-prevent) (fn [] (.removeEventListener el \"pointerdown\" down) (.removeEventListener el \"pointermove\" move) (.removeEventListener el \"pointerup\" up) (.removeEventListener el \"wheel\" wheel) (.removeEventListener el \"touchstart\" touch-prevent) (.removeEventListener el \"touchmove\" touch-prevent) (.removeEventListener el \"gesturestart\" touch-prevent) (.removeEventListener el \"gesturechange\" touch-prevent))))) [on-pointer-down on-pointer-move on-pointer-up on-wheel])",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.canvas.infinite_canvas,tldraw.ui.canvas.infinite_canvas.displayName);

(tldraw.ui.canvas.infinite_canvas.fast_refresh_signature = sig__35637__auto___52462);
} else {
}
} else {
}


//# sourceMappingURL=tldraw.ui.canvas.js.map

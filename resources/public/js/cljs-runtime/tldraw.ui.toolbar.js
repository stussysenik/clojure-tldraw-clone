goog.provide('tldraw.ui.toolbar');
tldraw.ui.toolbar.tool_icons = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),"\u2196"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"draw-rect","draw-rect",-1268379642),"\u25A1"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"hand","hand",791601933),"\u270B"], null)], null);
tldraw.ui.toolbar.btn_style = (function tldraw$ui$toolbar$btn_style(active_QMARK_){
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"align-items","align-items",-267946462),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"transition","transition",765692007),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"height","height",1025178622)],["center",(cljs.core.truth_(active_QMARK_)?"#1d1d1d":"#8b8b8b"),"18px","background 100ms ease","36px",(cljs.core.truth_(active_QMARK_)?"#f0f0f0":"transparent"),"pointer","center","flex","none","8px","36px"]);
});
tldraw.ui.toolbar.history_btn_style = (function tldraw$ui$toolbar$history_btn_style(enabled_QMARK_){
return cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"align-items","align-items",-267946462),new cljs.core.Keyword(null,"color","color",1011675173),new cljs.core.Keyword(null,"font-size","font-size",-1847940346),new cljs.core.Keyword(null,"width","width",-384071477),new cljs.core.Keyword(null,"background","background",-863952629),new cljs.core.Keyword(null,"cursor","cursor",1011937484),new cljs.core.Keyword(null,"justify-content","justify-content",-1990475787),new cljs.core.Keyword(null,"display","display",242065432),new cljs.core.Keyword(null,"border","border",1444987323),new cljs.core.Keyword(null,"border-radius","border-radius",419594011),new cljs.core.Keyword(null,"height","height",1025178622)],["center",(cljs.core.truth_(enabled_QMARK_)?"#1d1d1d":"#d4d4d8"),"14px","32px",(cljs.core.truth_(enabled_QMARK_)?"transparent":"#f5f5f5"),(cljs.core.truth_(enabled_QMARK_)?"pointer":"default"),"center","flex","none","8px","32px"]);
});
tldraw.ui.toolbar.toolbar = (function tldraw$ui$toolbar$toolbar(props__35713__auto__){
var props46875 = uix.core.glue_args(props__35713__auto__);
var map__46876 = props46875;
var map__46876__$1 = cljs.core.__destructure_map(map__46876);
var current_tool = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"current-tool","current-tool",-941025603));
var on_select_tool = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"on-select-tool","on-select-tool",979520743));
var can_undo_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"can-undo?","can-undo?",1175089574));
var can_redo_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"can-redo?","can-redo?",1502250971));
var on_undo = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"on-undo","on-undo",1431156958));
var on_redo = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46876__$1,new cljs.core.Keyword(null,"on-redo","on-redo",819992239));
var ___35712__auto__ = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$1(props46875);
var f__35714__auto__ = (function (){

if(goog.DEBUG){
var temp__5804__auto___46883 = tldraw.ui.toolbar.toolbar.fast_refresh_signature;
if(cljs.core.truth_(temp__5804__auto___46883)){
var f__35628__auto___46884 = temp__5804__auto___46883;
(f__35628__auto___46884.cljs$core$IFn$_invoke$arity$0 ? f__35628__auto___46884.cljs$core$IFn$_invoke$arity$0() : f__35628__auto___46884.call(null));
} else {
}
} else {
}

return uix.compiler.aot._GT_el("div",[{'style':{'backdropFilter':"blur(12px)",'transform':"translateX(-50%)",'borderRadius':"12px",'bottom':"16px",'background':"rgba(255,255,255,0.95)",'userSelect':"none",'padding':"6px",'gap':"4px",'zIndex':(1000),'display':"flex",'position':"fixed",'boxShadow':"0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)",'left':"50%"},'onPointerDown':(function (e){
return e.stopPropagation();
})}],[uix.compiler.aot._GT_el("div",[{'style':{'display':"flex",'gap':"2px",'paddingRight':"8px",'borderRight':"1px solid #e5e5e5",'marginRight':"4px"}}],[uix.compiler.aot._GT_el("button",[{'onClick':on_undo,'disabled':cljs.core.not(can_undo_QMARK_),'aria-label':"Undo",'title':"Undo (Ctrl+Z)",'style':uix.compiler.attributes.convert_props(tldraw.ui.toolbar.history_btn_style(can_undo_QMARK_),[],true)}],["\u21A9"]),uix.compiler.aot._GT_el("button",[{'onClick':on_redo,'disabled':cljs.core.not(can_redo_QMARK_),'aria-label':"Redo",'title':"Redo (Ctrl+Shift+Z)",'style':uix.compiler.attributes.convert_props(tldraw.ui.toolbar.history_btn_style(can_redo_QMARK_),[],true)}],["\u21AA"])]),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__46877){
var vec__46878 = p__46877;
var tool = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46878,(0),null);
var icon = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46878,(1),null);
return uix.compiler.aot._GT_el("button",[{'key':cljs.core.name(tool),'onClick':(function (){
return (on_select_tool.cljs$core$IFn$_invoke$arity$1 ? on_select_tool.cljs$core$IFn$_invoke$arity$1(tool) : on_select_tool.call(null,tool));
}),'aria-label':["Select ",cljs.core.name(tool)," tool"].join(''),'aria-pressed':cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_tool,tool),'title':[cljs.core.name(tool)," tool"].join(''),'style':uix.compiler.attributes.convert_props(tldraw.ui.toolbar.btn_style(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(current_tool,tool)),[],true)}],[icon]);
}),tldraw.ui.toolbar.tool_icons)]);
});
if(goog.DEBUG){
var _STAR_current_component_STAR__orig_val__46881 = uix.core._STAR_current_component_STAR_;
var _STAR_current_component_STAR__temp_val__46882 = tldraw.ui.toolbar.toolbar;
(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__temp_val__46882);

try{if(((cljs.core.map_QMARK_(props46875)) || ((props46875 == null)))){
} else {
throw (new Error(["Assert failed: ",["UIx component expects a map of props, but instead got ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(props46875)].join(''),"\n","(clojure.core/or (clojure.core/map? props46875) (clojure.core/nil? props46875))"].join('')));
}

return f__35714__auto__();
}finally {(uix.core._STAR_current_component_STAR_ = _STAR_current_component_STAR__orig_val__46881);
}} else {
return f__35714__auto__();
}
});

(tldraw.ui.toolbar.toolbar.uix_component_QMARK_ = true);

uix.core.set_display_name(tldraw.ui.toolbar.toolbar,"tldraw.ui.toolbar/toolbar");

if(goog.DEBUG){
if((typeof globalThis !== 'undefined') && (typeof globalThis.uix !== 'undefined') && (typeof globalThis.uix.dev !== 'undefined')){
var sig__35637__auto___46885 = globalThis.uix.dev.signature_BANG_();
(sig__35637__auto___46885.cljs$core$IFn$_invoke$arity$4 ? sig__35637__auto___46885.cljs$core$IFn$_invoke$arity$4(tldraw.ui.toolbar.toolbar,"",null,null) : sig__35637__auto___46885.call(null,tldraw.ui.toolbar.toolbar,"",null,null));

globalThis.uix.dev.register_BANG_(tldraw.ui.toolbar.toolbar,tldraw.ui.toolbar.toolbar.displayName);

(tldraw.ui.toolbar.toolbar.fast_refresh_signature = sig__35637__auto___46885);
} else {
}
} else {
}


//# sourceMappingURL=tldraw.ui.toolbar.js.map

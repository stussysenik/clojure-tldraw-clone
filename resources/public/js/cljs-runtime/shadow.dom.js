goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_28459 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_28459(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_28463 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_28463(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__26631 = coll;
var G__26632 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__26631,G__26632) : shadow.dom.lazy_native_coll_seq.call(null,G__26631,G__26632));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5002__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode(cljs.core.str.cljs$core$IFn$_invoke$arity$1(el));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__26636 = arguments.length;
switch (G__26636) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__26638 = arguments.length;
switch (G__26638) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__26640 = arguments.length;
switch (G__26640) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__26644 = arguments.length;
switch (G__26644) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__26655 = arguments.length;
switch (G__26655) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__26658 = arguments.length;
switch (G__26658) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e26674){if((e26674 instanceof Object)){
var e = e26674;
return console.log("didnt support attachEvent",el,e);
} else {
throw e26674;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5002__auto__ = (!((typeof document !== 'undefined')));
if(or__5002__auto__){
return or__5002__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent(["on",cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)].join(''),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__26688 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__26689 = null;
var count__26690 = (0);
var i__26691 = (0);
while(true){
if((i__26691 < count__26690)){
var el = chunk__26689.cljs$core$IIndexed$_nth$arity$2(null,i__26691);
var handler_28491__$1 = ((function (seq__26688,chunk__26689,count__26690,i__26691,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__26688,chunk__26689,count__26690,i__26691,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_28491__$1);


var G__28492 = seq__26688;
var G__28493 = chunk__26689;
var G__28494 = count__26690;
var G__28495 = (i__26691 + (1));
seq__26688 = G__28492;
chunk__26689 = G__28493;
count__26690 = G__28494;
i__26691 = G__28495;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__26688);
if(temp__5804__auto__){
var seq__26688__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26688__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__26688__$1);
var G__28496 = cljs.core.chunk_rest(seq__26688__$1);
var G__28497 = c__5525__auto__;
var G__28498 = cljs.core.count(c__5525__auto__);
var G__28499 = (0);
seq__26688 = G__28496;
chunk__26689 = G__28497;
count__26690 = G__28498;
i__26691 = G__28499;
continue;
} else {
var el = cljs.core.first(seq__26688__$1);
var handler_28500__$1 = ((function (seq__26688,chunk__26689,count__26690,i__26691,el,seq__26688__$1,temp__5804__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__26688,chunk__26689,count__26690,i__26691,el,seq__26688__$1,temp__5804__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_28500__$1);


var G__28501 = cljs.core.next(seq__26688__$1);
var G__28502 = null;
var G__28503 = (0);
var G__28504 = (0);
seq__26688 = G__28501;
chunk__26689 = G__28502;
count__26690 = G__28503;
i__26691 = G__28504;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__26763 = arguments.length;
switch (G__26763) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__26787 = cljs.core.seq(events);
var chunk__26788 = null;
var count__26789 = (0);
var i__26790 = (0);
while(true){
if((i__26790 < count__26789)){
var vec__26806 = chunk__26788.cljs$core$IIndexed$_nth$arity$2(null,i__26790);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26806,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26806,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__28510 = seq__26787;
var G__28511 = chunk__26788;
var G__28512 = count__26789;
var G__28513 = (i__26790 + (1));
seq__26787 = G__28510;
chunk__26788 = G__28511;
count__26789 = G__28512;
i__26790 = G__28513;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__26787);
if(temp__5804__auto__){
var seq__26787__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26787__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__26787__$1);
var G__28514 = cljs.core.chunk_rest(seq__26787__$1);
var G__28515 = c__5525__auto__;
var G__28516 = cljs.core.count(c__5525__auto__);
var G__28517 = (0);
seq__26787 = G__28514;
chunk__26788 = G__28515;
count__26789 = G__28516;
i__26790 = G__28517;
continue;
} else {
var vec__26836 = cljs.core.first(seq__26787__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26836,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26836,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__28518 = cljs.core.next(seq__26787__$1);
var G__28519 = null;
var G__28520 = (0);
var G__28521 = (0);
seq__26787 = G__28518;
chunk__26788 = G__28519;
count__26789 = G__28520;
i__26790 = G__28521;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__26852 = cljs.core.seq(styles);
var chunk__26853 = null;
var count__26854 = (0);
var i__26855 = (0);
while(true){
if((i__26855 < count__26854)){
var vec__26880 = chunk__26853.cljs$core$IIndexed$_nth$arity$2(null,i__26855);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26880,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26880,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__28522 = seq__26852;
var G__28523 = chunk__26853;
var G__28524 = count__26854;
var G__28525 = (i__26855 + (1));
seq__26852 = G__28522;
chunk__26853 = G__28523;
count__26854 = G__28524;
i__26855 = G__28525;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__26852);
if(temp__5804__auto__){
var seq__26852__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__26852__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__26852__$1);
var G__28526 = cljs.core.chunk_rest(seq__26852__$1);
var G__28527 = c__5525__auto__;
var G__28528 = cljs.core.count(c__5525__auto__);
var G__28529 = (0);
seq__26852 = G__28526;
chunk__26853 = G__28527;
count__26854 = G__28528;
i__26855 = G__28529;
continue;
} else {
var vec__26920 = cljs.core.first(seq__26852__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26920,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__26920,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__28531 = cljs.core.next(seq__26852__$1);
var G__28532 = null;
var G__28533 = (0);
var G__28534 = (0);
seq__26852 = G__28531;
chunk__26853 = G__28532;
count__26854 = G__28533;
i__26855 = G__28534;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__26936_28535 = key;
var G__26936_28536__$1 = (((G__26936_28535 instanceof cljs.core.Keyword))?G__26936_28535.fqn:null);
switch (G__26936_28536__$1) {
case "id":
(el.id = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "class":
(el.className = cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_28547 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5002__auto__ = goog.string.startsWith(ks_28547,"data-");
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return goog.string.startsWith(ks_28547,"aria-");
}
})())){
el.setAttribute(ks_28547,value);
} else {
(el[ks_28547] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class)].join('');
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw ["cant have id after class?",spec__$1].join('');
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__27029){
var map__27030 = p__27029;
var map__27030__$1 = cljs.core.__destructure_map(map__27030);
var props = map__27030__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__27030__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__27032 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27032,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27032,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27032,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__27041 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__27041,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__27041;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__27047 = arguments.length;
switch (G__27047) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5804__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5804__auto__)){
var n = temp__5804__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__27058){
var vec__27059 = p__27058;
var seq__27060 = cljs.core.seq(vec__27059);
var first__27061 = cljs.core.first(seq__27060);
var seq__27060__$1 = cljs.core.next(seq__27060);
var nn = first__27061;
var first__27061__$1 = cljs.core.first(seq__27060__$1);
var seq__27060__$2 = cljs.core.next(seq__27060__$1);
var np = first__27061__$1;
var nc = seq__27060__$2;
var node = vec__27059;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__27066 = nn;
var G__27067 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__27066,G__27067) : create_fn.call(null,G__27066,G__27067));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__27072 = nn;
var G__27073 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__27072,G__27073) : create_fn.call(null,G__27072,G__27073));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__27084 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27084,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27084,(1),null);
var seq__27087_28552 = cljs.core.seq(node_children);
var chunk__27088_28553 = null;
var count__27089_28554 = (0);
var i__27090_28555 = (0);
while(true){
if((i__27090_28555 < count__27089_28554)){
var child_struct_28556 = chunk__27088_28553.cljs$core$IIndexed$_nth$arity$2(null,i__27090_28555);
var children_28558 = shadow.dom.dom_node(child_struct_28556);
if(cljs.core.seq_QMARK_(children_28558)){
var seq__27154_28561 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_28558));
var chunk__27156_28562 = null;
var count__27157_28563 = (0);
var i__27158_28564 = (0);
while(true){
if((i__27158_28564 < count__27157_28563)){
var child_28565 = chunk__27156_28562.cljs$core$IIndexed$_nth$arity$2(null,i__27158_28564);
if(cljs.core.truth_(child_28565)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_28565);


var G__28566 = seq__27154_28561;
var G__28567 = chunk__27156_28562;
var G__28568 = count__27157_28563;
var G__28569 = (i__27158_28564 + (1));
seq__27154_28561 = G__28566;
chunk__27156_28562 = G__28567;
count__27157_28563 = G__28568;
i__27158_28564 = G__28569;
continue;
} else {
var G__28573 = seq__27154_28561;
var G__28574 = chunk__27156_28562;
var G__28575 = count__27157_28563;
var G__28576 = (i__27158_28564 + (1));
seq__27154_28561 = G__28573;
chunk__27156_28562 = G__28574;
count__27157_28563 = G__28575;
i__27158_28564 = G__28576;
continue;
}
} else {
var temp__5804__auto___28577 = cljs.core.seq(seq__27154_28561);
if(temp__5804__auto___28577){
var seq__27154_28578__$1 = temp__5804__auto___28577;
if(cljs.core.chunked_seq_QMARK_(seq__27154_28578__$1)){
var c__5525__auto___28579 = cljs.core.chunk_first(seq__27154_28578__$1);
var G__28580 = cljs.core.chunk_rest(seq__27154_28578__$1);
var G__28581 = c__5525__auto___28579;
var G__28582 = cljs.core.count(c__5525__auto___28579);
var G__28583 = (0);
seq__27154_28561 = G__28580;
chunk__27156_28562 = G__28581;
count__27157_28563 = G__28582;
i__27158_28564 = G__28583;
continue;
} else {
var child_28584 = cljs.core.first(seq__27154_28578__$1);
if(cljs.core.truth_(child_28584)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_28584);


var G__28585 = cljs.core.next(seq__27154_28578__$1);
var G__28586 = null;
var G__28587 = (0);
var G__28588 = (0);
seq__27154_28561 = G__28585;
chunk__27156_28562 = G__28586;
count__27157_28563 = G__28587;
i__27158_28564 = G__28588;
continue;
} else {
var G__28589 = cljs.core.next(seq__27154_28578__$1);
var G__28590 = null;
var G__28591 = (0);
var G__28592 = (0);
seq__27154_28561 = G__28589;
chunk__27156_28562 = G__28590;
count__27157_28563 = G__28591;
i__27158_28564 = G__28592;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_28558);
}


var G__28593 = seq__27087_28552;
var G__28594 = chunk__27088_28553;
var G__28595 = count__27089_28554;
var G__28596 = (i__27090_28555 + (1));
seq__27087_28552 = G__28593;
chunk__27088_28553 = G__28594;
count__27089_28554 = G__28595;
i__27090_28555 = G__28596;
continue;
} else {
var temp__5804__auto___28597 = cljs.core.seq(seq__27087_28552);
if(temp__5804__auto___28597){
var seq__27087_28598__$1 = temp__5804__auto___28597;
if(cljs.core.chunked_seq_QMARK_(seq__27087_28598__$1)){
var c__5525__auto___28599 = cljs.core.chunk_first(seq__27087_28598__$1);
var G__28600 = cljs.core.chunk_rest(seq__27087_28598__$1);
var G__28601 = c__5525__auto___28599;
var G__28602 = cljs.core.count(c__5525__auto___28599);
var G__28603 = (0);
seq__27087_28552 = G__28600;
chunk__27088_28553 = G__28601;
count__27089_28554 = G__28602;
i__27090_28555 = G__28603;
continue;
} else {
var child_struct_28604 = cljs.core.first(seq__27087_28598__$1);
var children_28605 = shadow.dom.dom_node(child_struct_28604);
if(cljs.core.seq_QMARK_(children_28605)){
var seq__27176_28606 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_28605));
var chunk__27178_28607 = null;
var count__27179_28608 = (0);
var i__27180_28609 = (0);
while(true){
if((i__27180_28609 < count__27179_28608)){
var child_28612 = chunk__27178_28607.cljs$core$IIndexed$_nth$arity$2(null,i__27180_28609);
if(cljs.core.truth_(child_28612)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_28612);


var G__28613 = seq__27176_28606;
var G__28614 = chunk__27178_28607;
var G__28615 = count__27179_28608;
var G__28616 = (i__27180_28609 + (1));
seq__27176_28606 = G__28613;
chunk__27178_28607 = G__28614;
count__27179_28608 = G__28615;
i__27180_28609 = G__28616;
continue;
} else {
var G__28617 = seq__27176_28606;
var G__28618 = chunk__27178_28607;
var G__28619 = count__27179_28608;
var G__28620 = (i__27180_28609 + (1));
seq__27176_28606 = G__28617;
chunk__27178_28607 = G__28618;
count__27179_28608 = G__28619;
i__27180_28609 = G__28620;
continue;
}
} else {
var temp__5804__auto___28621__$1 = cljs.core.seq(seq__27176_28606);
if(temp__5804__auto___28621__$1){
var seq__27176_28622__$1 = temp__5804__auto___28621__$1;
if(cljs.core.chunked_seq_QMARK_(seq__27176_28622__$1)){
var c__5525__auto___28623 = cljs.core.chunk_first(seq__27176_28622__$1);
var G__28624 = cljs.core.chunk_rest(seq__27176_28622__$1);
var G__28625 = c__5525__auto___28623;
var G__28626 = cljs.core.count(c__5525__auto___28623);
var G__28627 = (0);
seq__27176_28606 = G__28624;
chunk__27178_28607 = G__28625;
count__27179_28608 = G__28626;
i__27180_28609 = G__28627;
continue;
} else {
var child_28630 = cljs.core.first(seq__27176_28622__$1);
if(cljs.core.truth_(child_28630)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_28630);


var G__28632 = cljs.core.next(seq__27176_28622__$1);
var G__28633 = null;
var G__28634 = (0);
var G__28635 = (0);
seq__27176_28606 = G__28632;
chunk__27178_28607 = G__28633;
count__27179_28608 = G__28634;
i__27180_28609 = G__28635;
continue;
} else {
var G__28640 = cljs.core.next(seq__27176_28622__$1);
var G__28641 = null;
var G__28642 = (0);
var G__28643 = (0);
seq__27176_28606 = G__28640;
chunk__27178_28607 = G__28641;
count__27179_28608 = G__28642;
i__27180_28609 = G__28643;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_28605);
}


var G__28645 = cljs.core.next(seq__27087_28598__$1);
var G__28646 = null;
var G__28647 = (0);
var G__28648 = (0);
seq__27087_28552 = G__28645;
chunk__27088_28553 = G__28646;
count__27089_28554 = G__28647;
i__27090_28555 = G__28648;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__27238 = cljs.core.seq(node);
var chunk__27239 = null;
var count__27240 = (0);
var i__27241 = (0);
while(true){
if((i__27241 < count__27240)){
var n = chunk__27239.cljs$core$IIndexed$_nth$arity$2(null,i__27241);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__28655 = seq__27238;
var G__28656 = chunk__27239;
var G__28657 = count__27240;
var G__28658 = (i__27241 + (1));
seq__27238 = G__28655;
chunk__27239 = G__28656;
count__27240 = G__28657;
i__27241 = G__28658;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__27238);
if(temp__5804__auto__){
var seq__27238__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27238__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__27238__$1);
var G__28660 = cljs.core.chunk_rest(seq__27238__$1);
var G__28661 = c__5525__auto__;
var G__28662 = cljs.core.count(c__5525__auto__);
var G__28663 = (0);
seq__27238 = G__28660;
chunk__27239 = G__28661;
count__27240 = G__28662;
i__27241 = G__28663;
continue;
} else {
var n = cljs.core.first(seq__27238__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__28670 = cljs.core.next(seq__27238__$1);
var G__28671 = null;
var G__28672 = (0);
var G__28673 = (0);
seq__27238 = G__28670;
chunk__27239 = G__28671;
count__27240 = G__28672;
i__27241 = G__28673;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__27265 = arguments.length;
switch (G__27265) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__27276 = arguments.length;
switch (G__27276) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__27296 = arguments.length;
switch (G__27296) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5002__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute(["data-",cljs.core.name(key)].join(''));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute(["data-",cljs.core.name(key)].join(''),cljs.core.str.cljs$core$IFn$_invoke$arity$1(value));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5732__auto__ = [];
var len__5726__auto___28703 = arguments.length;
var i__5727__auto___28704 = (0);
while(true){
if((i__5727__auto___28704 < len__5726__auto___28703)){
args__5732__auto__.push((arguments[i__5727__auto___28704]));

var G__28705 = (i__5727__auto___28704 + (1));
i__5727__auto___28704 = G__28705;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__27328_28706 = cljs.core.seq(nodes);
var chunk__27329_28707 = null;
var count__27330_28708 = (0);
var i__27331_28709 = (0);
while(true){
if((i__27331_28709 < count__27330_28708)){
var node_28710 = chunk__27329_28707.cljs$core$IIndexed$_nth$arity$2(null,i__27331_28709);
fragment.appendChild(shadow.dom._to_dom(node_28710));


var G__28711 = seq__27328_28706;
var G__28712 = chunk__27329_28707;
var G__28713 = count__27330_28708;
var G__28714 = (i__27331_28709 + (1));
seq__27328_28706 = G__28711;
chunk__27329_28707 = G__28712;
count__27330_28708 = G__28713;
i__27331_28709 = G__28714;
continue;
} else {
var temp__5804__auto___28715 = cljs.core.seq(seq__27328_28706);
if(temp__5804__auto___28715){
var seq__27328_28716__$1 = temp__5804__auto___28715;
if(cljs.core.chunked_seq_QMARK_(seq__27328_28716__$1)){
var c__5525__auto___28717 = cljs.core.chunk_first(seq__27328_28716__$1);
var G__28718 = cljs.core.chunk_rest(seq__27328_28716__$1);
var G__28719 = c__5525__auto___28717;
var G__28720 = cljs.core.count(c__5525__auto___28717);
var G__28721 = (0);
seq__27328_28706 = G__28718;
chunk__27329_28707 = G__28719;
count__27330_28708 = G__28720;
i__27331_28709 = G__28721;
continue;
} else {
var node_28723 = cljs.core.first(seq__27328_28716__$1);
fragment.appendChild(shadow.dom._to_dom(node_28723));


var G__28724 = cljs.core.next(seq__27328_28716__$1);
var G__28725 = null;
var G__28726 = (0);
var G__28727 = (0);
seq__27328_28706 = G__28724;
chunk__27329_28707 = G__28725;
count__27330_28708 = G__28726;
i__27331_28709 = G__28727;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq27321){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq27321));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__27350_28728 = cljs.core.seq(scripts);
var chunk__27351_28729 = null;
var count__27352_28730 = (0);
var i__27353_28731 = (0);
while(true){
if((i__27353_28731 < count__27352_28730)){
var vec__27368_28732 = chunk__27351_28729.cljs$core$IIndexed$_nth$arity$2(null,i__27353_28731);
var script_tag_28733 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27368_28732,(0),null);
var script_body_28734 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27368_28732,(1),null);
eval(script_body_28734);


var G__28735 = seq__27350_28728;
var G__28736 = chunk__27351_28729;
var G__28737 = count__27352_28730;
var G__28738 = (i__27353_28731 + (1));
seq__27350_28728 = G__28735;
chunk__27351_28729 = G__28736;
count__27352_28730 = G__28737;
i__27353_28731 = G__28738;
continue;
} else {
var temp__5804__auto___28739 = cljs.core.seq(seq__27350_28728);
if(temp__5804__auto___28739){
var seq__27350_28740__$1 = temp__5804__auto___28739;
if(cljs.core.chunked_seq_QMARK_(seq__27350_28740__$1)){
var c__5525__auto___28742 = cljs.core.chunk_first(seq__27350_28740__$1);
var G__28743 = cljs.core.chunk_rest(seq__27350_28740__$1);
var G__28744 = c__5525__auto___28742;
var G__28745 = cljs.core.count(c__5525__auto___28742);
var G__28746 = (0);
seq__27350_28728 = G__28743;
chunk__27351_28729 = G__28744;
count__27352_28730 = G__28745;
i__27353_28731 = G__28746;
continue;
} else {
var vec__27381_28747 = cljs.core.first(seq__27350_28740__$1);
var script_tag_28748 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27381_28747,(0),null);
var script_body_28749 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27381_28747,(1),null);
eval(script_body_28749);


var G__28751 = cljs.core.next(seq__27350_28740__$1);
var G__28752 = null;
var G__28753 = (0);
var G__28754 = (0);
seq__27350_28728 = G__28751;
chunk__27351_28729 = G__28752;
count__27352_28730 = G__28753;
i__27353_28731 = G__28754;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__27384){
var vec__27386 = p__27384;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27386,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27386,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__27398 = arguments.length;
switch (G__27398) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | (0))),"px"].join('');
});
shadow.dom.pct = (function shadow$dom$pct(value){
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(value),"%"].join('');
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__27422 = cljs.core.seq(style_keys);
var chunk__27423 = null;
var count__27424 = (0);
var i__27425 = (0);
while(true){
if((i__27425 < count__27424)){
var it = chunk__27423.cljs$core$IIndexed$_nth$arity$2(null,i__27425);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__28767 = seq__27422;
var G__28768 = chunk__27423;
var G__28769 = count__27424;
var G__28770 = (i__27425 + (1));
seq__27422 = G__28767;
chunk__27423 = G__28768;
count__27424 = G__28769;
i__27425 = G__28770;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__27422);
if(temp__5804__auto__){
var seq__27422__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__27422__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__27422__$1);
var G__28771 = cljs.core.chunk_rest(seq__27422__$1);
var G__28772 = c__5525__auto__;
var G__28773 = cljs.core.count(c__5525__auto__);
var G__28774 = (0);
seq__27422 = G__28771;
chunk__27423 = G__28772;
count__27424 = G__28773;
i__27425 = G__28774;
continue;
} else {
var it = cljs.core.first(seq__27422__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__28777 = cljs.core.next(seq__27422__$1);
var G__28778 = null;
var G__28779 = (0);
var G__28780 = (0);
seq__27422 = G__28777;
chunk__27423 = G__28778;
count__27424 = G__28779;
i__27425 = G__28780;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k27440,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__27468 = k27440;
var G__27468__$1 = (((G__27468 instanceof cljs.core.Keyword))?G__27468.fqn:null);
switch (G__27468__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k27440,else__5303__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__27473){
var vec__27474 = p__27473;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27474,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27474,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__27439){
var self__ = this;
var G__27439__$1 = this;
return (new cljs.core.RecordIter((0),G__27439__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this27441,other27442){
var self__ = this;
var this27441__$1 = this;
return (((!((other27442 == null)))) && ((((this27441__$1.constructor === other27442.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27441__$1.x,other27442.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27441__$1.y,other27442.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27441__$1.__extmap,other27442.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k27440){
var self__ = this;
var this__5307__auto____$1 = this;
var G__27523 = k27440;
var G__27523__$1 = (((G__27523 instanceof cljs.core.Keyword))?G__27523.fqn:null);
switch (G__27523__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k27440);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__27439){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__27527 = cljs.core.keyword_identical_QMARK_;
var expr__27528 = k__5309__auto__;
if(cljs.core.truth_((pred__27527.cljs$core$IFn$_invoke$arity$2 ? pred__27527.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__27528) : pred__27527.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__27528)))){
return (new shadow.dom.Coordinate(G__27439,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__27527.cljs$core$IFn$_invoke$arity$2 ? pred__27527.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__27528) : pred__27527.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__27528)))){
return (new shadow.dom.Coordinate(self__.x,G__27439,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__27439),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__27439){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__27439,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__27453){
var extmap__5342__auto__ = (function (){var G__27553 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__27453,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__27453)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__27553);
} else {
return G__27553;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__27453),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__27453),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5300__auto__,k__5301__auto__){
var self__ = this;
var this__5300__auto____$1 = this;
return this__5300__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5301__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5302__auto__,k27600,else__5303__auto__){
var self__ = this;
var this__5302__auto____$1 = this;
var G__27628 = k27600;
var G__27628__$1 = (((G__27628 instanceof cljs.core.Keyword))?G__27628.fqn:null);
switch (G__27628__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k27600,else__5303__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5320__auto__,f__5321__auto__,init__5322__auto__){
var self__ = this;
var this__5320__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5323__auto__,p__27637){
var vec__27638 = p__27637;
var k__5324__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27638,(0),null);
var v__5325__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__27638,(1),null);
return (f__5321__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5321__auto__.cljs$core$IFn$_invoke$arity$3(ret__5323__auto__,k__5324__auto__,v__5325__auto__) : f__5321__auto__.call(null,ret__5323__auto__,k__5324__auto__,v__5325__auto__));
}),init__5322__auto__,this__5320__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5315__auto__,writer__5316__auto__,opts__5317__auto__){
var self__ = this;
var this__5315__auto____$1 = this;
var pr_pair__5318__auto__ = (function (keyval__5319__auto__){
return cljs.core.pr_sequential_writer(writer__5316__auto__,cljs.core.pr_writer,""," ","",opts__5317__auto__,keyval__5319__auto__);
});
return cljs.core.pr_sequential_writer(writer__5316__auto__,pr_pair__5318__auto__,"#shadow.dom.Size{",", ","}",opts__5317__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__27599){
var self__ = this;
var G__27599__$1 = this;
return (new cljs.core.RecordIter((0),G__27599__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5298__auto__){
var self__ = this;
var this__5298__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5295__auto__){
var self__ = this;
var this__5295__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5304__auto__){
var self__ = this;
var this__5304__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5296__auto__){
var self__ = this;
var this__5296__auto____$1 = this;
var h__5111__auto__ = self__.__hash;
if((!((h__5111__auto__ == null)))){
return h__5111__auto__;
} else {
var h__5111__auto____$1 = (function (coll__5297__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5297__auto__));
})(this__5296__auto____$1);
(self__.__hash = h__5111__auto____$1);

return h__5111__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this27601,other27602){
var self__ = this;
var this27601__$1 = this;
return (((!((other27602 == null)))) && ((((this27601__$1.constructor === other27602.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27601__$1.w,other27602.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27601__$1.h,other27602.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this27601__$1.__extmap,other27602.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5310__auto__,k__5311__auto__){
var self__ = this;
var this__5310__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5311__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5310__auto____$1),self__.__meta),k__5311__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5311__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5307__auto__,k27600){
var self__ = this;
var this__5307__auto____$1 = this;
var G__27746 = k27600;
var G__27746__$1 = (((G__27746 instanceof cljs.core.Keyword))?G__27746.fqn:null);
switch (G__27746__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k27600);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5308__auto__,k__5309__auto__,G__27599){
var self__ = this;
var this__5308__auto____$1 = this;
var pred__27759 = cljs.core.keyword_identical_QMARK_;
var expr__27760 = k__5309__auto__;
if(cljs.core.truth_((pred__27759.cljs$core$IFn$_invoke$arity$2 ? pred__27759.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__27760) : pred__27759.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__27760)))){
return (new shadow.dom.Size(G__27599,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__27759.cljs$core$IFn$_invoke$arity$2 ? pred__27759.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__27760) : pred__27759.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__27760)))){
return (new shadow.dom.Size(self__.w,G__27599,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5309__auto__,G__27599),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5313__auto__){
var self__ = this;
var this__5313__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5299__auto__,G__27599){
var self__ = this;
var this__5299__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__27599,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5305__auto__,entry__5306__auto__){
var self__ = this;
var this__5305__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5306__auto__)){
return this__5305__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5306__auto__,(0)),cljs.core._nth(entry__5306__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5305__auto____$1,entry__5306__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5346__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5346__auto__,writer__5347__auto__){
return cljs.core._write(writer__5347__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__27606){
var extmap__5342__auto__ = (function (){var G__27816 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__27606,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__27606)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__27816);
} else {
return G__27816;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__27606),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__27606),null,cljs.core.not_empty(extmap__5342__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5590__auto__ = opts;
var l__5591__auto__ = a__5590__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5591__auto__)){
var G__28904 = (i + (1));
var G__28905 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__28904;
ret = G__28905;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return [cljs.core.str.cljs$core$IFn$_invoke$arity$1(path),"?",clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__28058){
var vec__28060 = p__28058;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28060,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28060,(1),null);
return [cljs.core.name(k),"=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent(cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))].join('');
}),query_params))].join('');
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__28072 = arguments.length;
switch (G__28072) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5802__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5802__auto__)){
var child = temp__5802__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__28938 = ps;
var G__28939 = (i + (1));
el__$1 = G__28938;
i = G__28939;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__28222 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28222,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28222,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28222,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__28236_28957 = cljs.core.seq(props);
var chunk__28237_28958 = null;
var count__28238_28959 = (0);
var i__28239_28960 = (0);
while(true){
if((i__28239_28960 < count__28238_28959)){
var vec__28272_28961 = chunk__28237_28958.cljs$core$IIndexed$_nth$arity$2(null,i__28239_28960);
var k_28962 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28272_28961,(0),null);
var v_28963 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28272_28961,(1),null);
el.setAttributeNS((function (){var temp__5804__auto__ = cljs.core.namespace(k_28962);
if(cljs.core.truth_(temp__5804__auto__)){
var ns = temp__5804__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_28962),v_28963);


var G__28964 = seq__28236_28957;
var G__28965 = chunk__28237_28958;
var G__28966 = count__28238_28959;
var G__28967 = (i__28239_28960 + (1));
seq__28236_28957 = G__28964;
chunk__28237_28958 = G__28965;
count__28238_28959 = G__28966;
i__28239_28960 = G__28967;
continue;
} else {
var temp__5804__auto___28968 = cljs.core.seq(seq__28236_28957);
if(temp__5804__auto___28968){
var seq__28236_28973__$1 = temp__5804__auto___28968;
if(cljs.core.chunked_seq_QMARK_(seq__28236_28973__$1)){
var c__5525__auto___28974 = cljs.core.chunk_first(seq__28236_28973__$1);
var G__28975 = cljs.core.chunk_rest(seq__28236_28973__$1);
var G__28976 = c__5525__auto___28974;
var G__28977 = cljs.core.count(c__5525__auto___28974);
var G__28978 = (0);
seq__28236_28957 = G__28975;
chunk__28237_28958 = G__28976;
count__28238_28959 = G__28977;
i__28239_28960 = G__28978;
continue;
} else {
var vec__28290_28984 = cljs.core.first(seq__28236_28973__$1);
var k_28985 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28290_28984,(0),null);
var v_28986 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28290_28984,(1),null);
el.setAttributeNS((function (){var temp__5804__auto____$1 = cljs.core.namespace(k_28985);
if(cljs.core.truth_(temp__5804__auto____$1)){
var ns = temp__5804__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_28985),v_28986);


var G__28994 = cljs.core.next(seq__28236_28973__$1);
var G__28995 = null;
var G__28996 = (0);
var G__28998 = (0);
seq__28236_28957 = G__28994;
chunk__28237_28958 = G__28995;
count__28238_28959 = G__28996;
i__28239_28960 = G__28998;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__28325 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28325,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28325,(1),null);
var seq__28330_29003 = cljs.core.seq(node_children);
var chunk__28332_29004 = null;
var count__28333_29005 = (0);
var i__28334_29006 = (0);
while(true){
if((i__28334_29006 < count__28333_29005)){
var child_struct_29011 = chunk__28332_29004.cljs$core$IIndexed$_nth$arity$2(null,i__28334_29006);
if((!((child_struct_29011 == null)))){
if(typeof child_struct_29011 === 'string'){
var text_29018 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_29018),child_struct_29011].join(''));
} else {
var children_29021 = shadow.dom.svg_node(child_struct_29011);
if(cljs.core.seq_QMARK_(children_29021)){
var seq__28372_29026 = cljs.core.seq(children_29021);
var chunk__28374_29027 = null;
var count__28375_29028 = (0);
var i__28376_29029 = (0);
while(true){
if((i__28376_29029 < count__28375_29028)){
var child_29031 = chunk__28374_29027.cljs$core$IIndexed$_nth$arity$2(null,i__28376_29029);
if(cljs.core.truth_(child_29031)){
node.appendChild(child_29031);


var G__29036 = seq__28372_29026;
var G__29037 = chunk__28374_29027;
var G__29038 = count__28375_29028;
var G__29039 = (i__28376_29029 + (1));
seq__28372_29026 = G__29036;
chunk__28374_29027 = G__29037;
count__28375_29028 = G__29038;
i__28376_29029 = G__29039;
continue;
} else {
var G__29040 = seq__28372_29026;
var G__29041 = chunk__28374_29027;
var G__29042 = count__28375_29028;
var G__29043 = (i__28376_29029 + (1));
seq__28372_29026 = G__29040;
chunk__28374_29027 = G__29041;
count__28375_29028 = G__29042;
i__28376_29029 = G__29043;
continue;
}
} else {
var temp__5804__auto___29044 = cljs.core.seq(seq__28372_29026);
if(temp__5804__auto___29044){
var seq__28372_29045__$1 = temp__5804__auto___29044;
if(cljs.core.chunked_seq_QMARK_(seq__28372_29045__$1)){
var c__5525__auto___29046 = cljs.core.chunk_first(seq__28372_29045__$1);
var G__29048 = cljs.core.chunk_rest(seq__28372_29045__$1);
var G__29049 = c__5525__auto___29046;
var G__29050 = cljs.core.count(c__5525__auto___29046);
var G__29051 = (0);
seq__28372_29026 = G__29048;
chunk__28374_29027 = G__29049;
count__28375_29028 = G__29050;
i__28376_29029 = G__29051;
continue;
} else {
var child_29053 = cljs.core.first(seq__28372_29045__$1);
if(cljs.core.truth_(child_29053)){
node.appendChild(child_29053);


var G__29054 = cljs.core.next(seq__28372_29045__$1);
var G__29055 = null;
var G__29056 = (0);
var G__29057 = (0);
seq__28372_29026 = G__29054;
chunk__28374_29027 = G__29055;
count__28375_29028 = G__29056;
i__28376_29029 = G__29057;
continue;
} else {
var G__29058 = cljs.core.next(seq__28372_29045__$1);
var G__29059 = null;
var G__29060 = (0);
var G__29061 = (0);
seq__28372_29026 = G__29058;
chunk__28374_29027 = G__29059;
count__28375_29028 = G__29060;
i__28376_29029 = G__29061;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_29021);
}
}


var G__29062 = seq__28330_29003;
var G__29063 = chunk__28332_29004;
var G__29064 = count__28333_29005;
var G__29065 = (i__28334_29006 + (1));
seq__28330_29003 = G__29062;
chunk__28332_29004 = G__29063;
count__28333_29005 = G__29064;
i__28334_29006 = G__29065;
continue;
} else {
var G__29066 = seq__28330_29003;
var G__29067 = chunk__28332_29004;
var G__29068 = count__28333_29005;
var G__29069 = (i__28334_29006 + (1));
seq__28330_29003 = G__29066;
chunk__28332_29004 = G__29067;
count__28333_29005 = G__29068;
i__28334_29006 = G__29069;
continue;
}
} else {
var temp__5804__auto___29071 = cljs.core.seq(seq__28330_29003);
if(temp__5804__auto___29071){
var seq__28330_29073__$1 = temp__5804__auto___29071;
if(cljs.core.chunked_seq_QMARK_(seq__28330_29073__$1)){
var c__5525__auto___29075 = cljs.core.chunk_first(seq__28330_29073__$1);
var G__29076 = cljs.core.chunk_rest(seq__28330_29073__$1);
var G__29077 = c__5525__auto___29075;
var G__29078 = cljs.core.count(c__5525__auto___29075);
var G__29079 = (0);
seq__28330_29003 = G__29076;
chunk__28332_29004 = G__29077;
count__28333_29005 = G__29078;
i__28334_29006 = G__29079;
continue;
} else {
var child_struct_29081 = cljs.core.first(seq__28330_29073__$1);
if((!((child_struct_29081 == null)))){
if(typeof child_struct_29081 === 'string'){
var text_29082 = (node["textContent"]);
(node["textContent"] = [cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_29082),child_struct_29081].join(''));
} else {
var children_29083 = shadow.dom.svg_node(child_struct_29081);
if(cljs.core.seq_QMARK_(children_29083)){
var seq__28413_29085 = cljs.core.seq(children_29083);
var chunk__28415_29086 = null;
var count__28416_29087 = (0);
var i__28417_29088 = (0);
while(true){
if((i__28417_29088 < count__28416_29087)){
var child_29089 = chunk__28415_29086.cljs$core$IIndexed$_nth$arity$2(null,i__28417_29088);
if(cljs.core.truth_(child_29089)){
node.appendChild(child_29089);


var G__29091 = seq__28413_29085;
var G__29092 = chunk__28415_29086;
var G__29093 = count__28416_29087;
var G__29094 = (i__28417_29088 + (1));
seq__28413_29085 = G__29091;
chunk__28415_29086 = G__29092;
count__28416_29087 = G__29093;
i__28417_29088 = G__29094;
continue;
} else {
var G__29095 = seq__28413_29085;
var G__29096 = chunk__28415_29086;
var G__29097 = count__28416_29087;
var G__29098 = (i__28417_29088 + (1));
seq__28413_29085 = G__29095;
chunk__28415_29086 = G__29096;
count__28416_29087 = G__29097;
i__28417_29088 = G__29098;
continue;
}
} else {
var temp__5804__auto___29099__$1 = cljs.core.seq(seq__28413_29085);
if(temp__5804__auto___29099__$1){
var seq__28413_29100__$1 = temp__5804__auto___29099__$1;
if(cljs.core.chunked_seq_QMARK_(seq__28413_29100__$1)){
var c__5525__auto___29101 = cljs.core.chunk_first(seq__28413_29100__$1);
var G__29102 = cljs.core.chunk_rest(seq__28413_29100__$1);
var G__29103 = c__5525__auto___29101;
var G__29104 = cljs.core.count(c__5525__auto___29101);
var G__29105 = (0);
seq__28413_29085 = G__29102;
chunk__28415_29086 = G__29103;
count__28416_29087 = G__29104;
i__28417_29088 = G__29105;
continue;
} else {
var child_29107 = cljs.core.first(seq__28413_29100__$1);
if(cljs.core.truth_(child_29107)){
node.appendChild(child_29107);


var G__29108 = cljs.core.next(seq__28413_29100__$1);
var G__29109 = null;
var G__29110 = (0);
var G__29111 = (0);
seq__28413_29085 = G__29108;
chunk__28415_29086 = G__29109;
count__28416_29087 = G__29110;
i__28417_29088 = G__29111;
continue;
} else {
var G__29112 = cljs.core.next(seq__28413_29100__$1);
var G__29113 = null;
var G__29114 = (0);
var G__29115 = (0);
seq__28413_29085 = G__29112;
chunk__28415_29086 = G__29113;
count__28416_29087 = G__29114;
i__28417_29088 = G__29115;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_29083);
}
}


var G__29116 = cljs.core.next(seq__28330_29073__$1);
var G__29117 = null;
var G__29118 = (0);
var G__29119 = (0);
seq__28330_29003 = G__29116;
chunk__28332_29004 = G__29117;
count__28333_29005 = G__29118;
i__28334_29006 = G__29119;
continue;
} else {
var G__29120 = cljs.core.next(seq__28330_29073__$1);
var G__29121 = null;
var G__29122 = (0);
var G__29123 = (0);
seq__28330_29003 = G__29120;
chunk__28332_29004 = G__29121;
count__28333_29005 = G__29122;
i__28334_29006 = G__29123;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___29132 = arguments.length;
var i__5727__auto___29134 = (0);
while(true){
if((i__5727__auto___29134 < len__5726__auto___29132)){
args__5732__auto__.push((arguments[i__5727__auto___29134]));

var G__29135 = (i__5727__auto___29134 + (1));
i__5727__auto___29134 = G__29135;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq28445){
var G__28446 = cljs.core.first(seq28445);
var seq28445__$1 = cljs.core.next(seq28445);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__28446,seq28445__$1);
}));


//# sourceMappingURL=shadow.dom.js.map

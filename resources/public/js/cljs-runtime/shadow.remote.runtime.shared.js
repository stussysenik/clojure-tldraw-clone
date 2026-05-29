goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__28559){
var map__28560 = p__28559;
var map__28560__$1 = cljs.core.__destructure_map(map__28560);
var runtime = map__28560__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28560__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5002__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_28898 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_28898)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__28610 = runtime;
var G__28611 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_28898);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__28610,G__28611) : shadow.remote.runtime.shared.process.call(null,G__28610,G__28611));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__28644,res){
var map__28649 = p__28644;
var map__28649__$1 = cljs.core.__destructure_map(map__28649);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28649__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28649__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__28650 = res;
var G__28650__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__28650,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__28650);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__28650__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__28650__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__28653 = arguments.length;
switch (G__28653) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__28664,msg,handlers,timeout_after_ms){
var map__28665 = p__28664;
var map__28665__$1 = cljs.core.__destructure_map(map__28665);
var runtime = map__28665__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28665__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
if(cljs.core.map_QMARK_(msg)){
} else {
throw (new Error("Assert failed: (map? msg)"));
}

if(cljs.core.map_QMARK_(handlers)){
} else {
throw (new Error("Assert failed: (map? handlers)"));
}

if(cljs.core.nat_int_QMARK_(timeout_after_ms)){
} else {
throw (new Error("Assert failed: (nat-int? timeout-after-ms)"));
}

var call_id = new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),cljs.core.inc);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"handlers","handlers",79528781),handlers,new cljs.core.Keyword(null,"called-at","called-at",607081160),shadow.remote.runtime.shared.now(),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg,new cljs.core.Keyword(null,"timeout","timeout",-318625318),timeout_after_ms], null));

return shadow.remote.runtime.api.relay_msg(runtime,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id));
}));

(shadow.remote.runtime.shared.call.cljs$lang$maxFixedArity = 4);

shadow.remote.runtime.shared.trigger_BANG_ = (function shadow$remote$runtime$shared$trigger_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___28910 = arguments.length;
var i__5727__auto___28911 = (0);
while(true){
if((i__5727__auto___28911 < len__5726__auto___28910)){
args__5732__auto__.push((arguments[i__5727__auto___28911]));

var G__28912 = (i__5727__auto___28911 + (1));
i__5727__auto___28911 = G__28912;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((2) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5733__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__28689,ev,args){
var map__28693 = p__28689;
var map__28693__$1 = cljs.core.__destructure_map(map__28693);
var runtime = map__28693__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28693__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__28694 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__28697 = null;
var count__28698 = (0);
var i__28699 = (0);
while(true){
if((i__28699 < count__28698)){
var ext = chunk__28697.cljs$core$IIndexed$_nth$arity$2(null,i__28699);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__28914 = seq__28694;
var G__28915 = chunk__28697;
var G__28916 = count__28698;
var G__28917 = (i__28699 + (1));
seq__28694 = G__28914;
chunk__28697 = G__28915;
count__28698 = G__28916;
i__28699 = G__28917;
continue;
} else {
var G__28918 = seq__28694;
var G__28919 = chunk__28697;
var G__28920 = count__28698;
var G__28921 = (i__28699 + (1));
seq__28694 = G__28918;
chunk__28697 = G__28919;
count__28698 = G__28920;
i__28699 = G__28921;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28694);
if(temp__5804__auto__){
var seq__28694__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28694__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28694__$1);
var G__28922 = cljs.core.chunk_rest(seq__28694__$1);
var G__28923 = c__5525__auto__;
var G__28924 = cljs.core.count(c__5525__auto__);
var G__28925 = (0);
seq__28694 = G__28922;
chunk__28697 = G__28923;
count__28698 = G__28924;
i__28699 = G__28925;
continue;
} else {
var ext = cljs.core.first(seq__28694__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__28926 = cljs.core.next(seq__28694__$1);
var G__28927 = null;
var G__28928 = (0);
var G__28929 = (0);
seq__28694 = G__28926;
chunk__28697 = G__28927;
count__28698 = G__28928;
i__28699 = G__28929;
continue;
} else {
var G__28930 = cljs.core.next(seq__28694__$1);
var G__28931 = null;
var G__28932 = (0);
var G__28933 = (0);
seq__28694 = G__28930;
chunk__28697 = G__28931;
count__28698 = G__28932;
i__28699 = G__28933;
continue;
}
}
} else {
return null;
}
}
break;
}
}));

(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq28682){
var G__28683 = cljs.core.first(seq28682);
var seq28682__$1 = cljs.core.next(seq28682);
var G__28684 = cljs.core.first(seq28682__$1);
var seq28682__$2 = cljs.core.next(seq28682__$1);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__28683,G__28684,seq28682__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__28758,p__28759){
var map__28761 = p__28758;
var map__28761__$1 = cljs.core.__destructure_map(map__28761);
var runtime = map__28761__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28761__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__28762 = p__28759;
var map__28762__$1 = cljs.core.__destructure_map(map__28762);
var msg = map__28762__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28762__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"welcome","welcome",-578152123),true], 0));

var map__28766 = cljs.core.deref(state_ref);
var map__28766__$1 = cljs.core.__destructure_map(map__28766);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28766__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28766__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__28776,msg){
var map__28781 = p__28776;
var map__28781__$1 = cljs.core.__destructure_map(map__28781);
var runtime = map__28781__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28781__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__28784,key,p__28785){
var map__28786 = p__28784;
var map__28786__$1 = cljs.core.__destructure_map(map__28786);
var state = map__28786__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28786__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__28787 = p__28785;
var map__28787__$1 = cljs.core.__destructure_map(map__28787);
var spec = map__28787__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28787__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
var transit_write_handlers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28787__$1,new cljs.core.Keyword(null,"transit-write-handlers","transit-write-handlers",1886308716));
if(cljs.core.contains_QMARK_(extensions,key)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("extension already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
}

return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("op already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"op","op",-1882987955),op_kw], null));
} else {
}

return cljs.core.assoc_in(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null),op_handler);
}),cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null),spec),ops);
});
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__28790,key,spec){
var map__28793 = p__28790;
var map__28793__$1 = cljs.core.__destructure_map(map__28793);
var runtime = map__28793__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28793__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);

var temp__5808__auto___29070 = new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125).cljs$core$IFn$_invoke$arity$1(spec);
if((temp__5808__auto___29070 == null)){
} else {
var on_welcome_29072 = temp__5808__auto___29070;
if(cljs.core.truth_(new cljs.core.Keyword(null,"welcome","welcome",-578152123).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))){
(on_welcome_29072.cljs$core$IFn$_invoke$arity$0 ? on_welcome_29072.cljs$core$IFn$_invoke$arity$0() : on_welcome_29072.call(null));
} else {
}
}

return runtime;
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__28795_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__28795_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__28797_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__28797_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__28798_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__28798_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__28799_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__28799_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__28800_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__28800_SHARP_);
})], null)], null));
});
shadow.remote.runtime.shared.del_extension_STAR_ = (function shadow$remote$runtime$shared$del_extension_STAR_(state,key){
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null));
if(cljs.core.not(ext)){
return state;
} else {
return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063)], null),cljs.core.dissoc,op_kw);
}),cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.dissoc,key),new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(ext));
}
});
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__28826,key){
var map__28827 = p__28826;
var map__28827__$1 = cljs.core.__destructure_map(map__28827);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28827__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__28829,msg){
var map__28830 = p__28829;
var map__28830__$1 = cljs.core.__destructure_map(map__28830);
var runtime = map__28830__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28830__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__28834,p__28835){
var map__28836 = p__28834;
var map__28836__$1 = cljs.core.__destructure_map(map__28836);
var runtime = map__28836__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28836__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__28837 = p__28835;
var map__28837__$1 = cljs.core.__destructure_map(map__28837);
var msg = map__28837__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28837__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28837__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var state = cljs.core.deref(state_ref);
var op_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op], null));
if(cljs.core.truth_(call_id)){
var cfg = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null));
var call_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cfg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),op], null));
if(cljs.core.truth_(call_handler)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([call_id], 0));

return (call_handler.cljs$core$IFn$_invoke$arity$1 ? call_handler.cljs$core$IFn$_invoke$arity$1(msg) : call_handler.call(null,msg));
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
return shadow.remote.runtime.shared.unhandled_call_result(cfg,msg);

}
}
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-not-found","client-not-found",-1754042614),op)){
return shadow.remote.runtime.shared.unhandled_client_not_found(runtime,msg);
} else {
return shadow.remote.runtime.shared.reply_unknown_op(runtime,msg);

}
}
}
});
shadow.remote.runtime.shared.run_on_idle = (function shadow$remote$runtime$shared$run_on_idle(state_ref){
var seq__28859 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__28861 = null;
var count__28862 = (0);
var i__28863 = (0);
while(true){
if((i__28863 < count__28862)){
var map__28872 = chunk__28861.cljs$core$IIndexed$_nth$arity$2(null,i__28863);
var map__28872__$1 = cljs.core.__destructure_map(map__28872);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28872__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__29182 = seq__28859;
var G__29183 = chunk__28861;
var G__29184 = count__28862;
var G__29185 = (i__28863 + (1));
seq__28859 = G__29182;
chunk__28861 = G__29183;
count__28862 = G__29184;
i__28863 = G__29185;
continue;
} else {
var G__29187 = seq__28859;
var G__29188 = chunk__28861;
var G__29189 = count__28862;
var G__29190 = (i__28863 + (1));
seq__28859 = G__29187;
chunk__28861 = G__29188;
count__28862 = G__29189;
i__28863 = G__29190;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__28859);
if(temp__5804__auto__){
var seq__28859__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__28859__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__28859__$1);
var G__29200 = cljs.core.chunk_rest(seq__28859__$1);
var G__29201 = c__5525__auto__;
var G__29202 = cljs.core.count(c__5525__auto__);
var G__29203 = (0);
seq__28859 = G__29200;
chunk__28861 = G__29201;
count__28862 = G__29202;
i__28863 = G__29203;
continue;
} else {
var map__28873 = cljs.core.first(seq__28859__$1);
var map__28873__$1 = cljs.core.__destructure_map(map__28873);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28873__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__29228 = cljs.core.next(seq__28859__$1);
var G__29229 = null;
var G__29230 = (0);
var G__29231 = (0);
seq__28859 = G__29228;
chunk__28861 = G__29229;
count__28862 = G__29230;
i__28863 = G__29231;
continue;
} else {
var G__29232 = cljs.core.next(seq__28859__$1);
var G__29233 = null;
var G__29234 = (0);
var G__29235 = (0);
seq__28859 = G__29232;
chunk__28861 = G__29233;
count__28862 = G__29234;
i__28863 = G__29235;
continue;
}
}
} else {
return null;
}
}
break;
}
});

//# sourceMappingURL=shadow.remote.runtime.shared.js.map

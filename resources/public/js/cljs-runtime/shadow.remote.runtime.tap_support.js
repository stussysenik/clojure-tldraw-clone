goog.provide('shadow.remote.runtime.tap_support');
shadow.remote.runtime.tap_support.tap_subscribe = (function shadow$remote$runtime$tap_support$tap_subscribe(p__33824,p__33825){
var map__33828 = p__33824;
var map__33828__$1 = cljs.core.__destructure_map(map__33828);
var svc = map__33828__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33828__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33828__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33828__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__33829 = p__33825;
var map__33829__$1 = cljs.core.__destructure_map(map__33829);
var msg = map__33829__$1;
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33829__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var summary = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33829__$1,new cljs.core.Keyword(null,"summary","summary",380847952));
var history__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33829__$1,new cljs.core.Keyword(null,"history","history",-247395220));
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__33829__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(subs_ref,cljs.core.assoc,from,msg);

if(cljs.core.truth_(history__$1)){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-subscribed","tap-subscribed",-1882247432),new cljs.core.Keyword(null,"history","history",-247395220),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (oid){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"oid","oid",-768692334),oid,new cljs.core.Keyword(null,"summary","summary",380847952),shadow.remote.runtime.obj_support.obj_describe_STAR_(obj_support,oid)], null);
}),shadow.remote.runtime.obj_support.get_tap_history(obj_support,num)))], null));
} else {
return null;
}
});
shadow.remote.runtime.tap_support.tap_unsubscribe = (function shadow$remote$runtime$tap_support$tap_unsubscribe(p__33840,p__33841){
var map__33842 = p__33840;
var map__33842__$1 = cljs.core.__destructure_map(map__33842);
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33842__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
var map__33843 = p__33841;
var map__33843__$1 = cljs.core.__destructure_map(map__33843);
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33843__$1,new cljs.core.Keyword(null,"from","from",1815293044));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,from);
});
shadow.remote.runtime.tap_support.request_tap_history = (function shadow$remote$runtime$tap_support$request_tap_history(p__33848,p__33849){
var map__33850 = p__33848;
var map__33850__$1 = cljs.core.__destructure_map(map__33850);
var obj_support = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33850__$1,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33850__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var map__33851 = p__33849;
var map__33851__$1 = cljs.core.__destructure_map(map__33851);
var msg = map__33851__$1;
var num = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__33851__$1,new cljs.core.Keyword(null,"num","num",1985240673),(10));
var tap_ids = shadow.remote.runtime.obj_support.get_tap_history(obj_support,num);
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap-history","tap-history",-282803347),new cljs.core.Keyword(null,"oids","oids",-1580877688),tap_ids], null));
});
shadow.remote.runtime.tap_support.tool_disconnect = (function shadow$remote$runtime$tap_support$tool_disconnect(p__33854,tid){
var map__33855 = p__33854;
var map__33855__$1 = cljs.core.__destructure_map(map__33855);
var svc = map__33855__$1;
var subs_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33855__$1,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(subs_ref,cljs.core.dissoc,tid);
});
shadow.remote.runtime.tap_support.start = (function shadow$remote$runtime$tap_support$start(runtime,obj_support){
var subs_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var tap_fn = (function shadow$remote$runtime$tap_support$start_$_runtime_tap(obj){
if((!((obj == null)))){
var oid = shadow.remote.runtime.obj_support.register(obj_support,obj,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),new cljs.core.Keyword(null,"tap","tap",-1086702463)], null));
var seq__33862 = cljs.core.seq(cljs.core.deref(subs_ref));
var chunk__33863 = null;
var count__33864 = (0);
var i__33865 = (0);
while(true){
if((i__33865 < count__33864)){
var vec__33873 = chunk__33863.cljs$core$IIndexed$_nth$arity$2(null,i__33865);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33873,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33873,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__33888 = seq__33862;
var G__33889 = chunk__33863;
var G__33890 = count__33864;
var G__33891 = (i__33865 + (1));
seq__33862 = G__33888;
chunk__33863 = G__33889;
count__33864 = G__33890;
i__33865 = G__33891;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__33862);
if(temp__5804__auto__){
var seq__33862__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__33862__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__33862__$1);
var G__33894 = cljs.core.chunk_rest(seq__33862__$1);
var G__33895 = c__5525__auto__;
var G__33896 = cljs.core.count(c__5525__auto__);
var G__33897 = (0);
seq__33862 = G__33894;
chunk__33863 = G__33895;
count__33864 = G__33896;
i__33865 = G__33897;
continue;
} else {
var vec__33877 = cljs.core.first(seq__33862__$1);
var tid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33877,(0),null);
var tap_config = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__33877,(1),null);
shadow.remote.runtime.api.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"tap","tap",-1086702463),new cljs.core.Keyword(null,"to","to",192099007),tid,new cljs.core.Keyword(null,"oid","oid",-768692334),oid], null));


var G__33898 = cljs.core.next(seq__33862__$1);
var G__33899 = null;
var G__33900 = (0);
var G__33901 = (0);
seq__33862 = G__33898;
chunk__33863 = G__33899;
count__33864 = G__33900;
i__33865 = G__33901;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
var svc = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime,new cljs.core.Keyword(null,"obj-support","obj-support",1522559229),obj_support,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461),tap_fn,new cljs.core.Keyword(null,"subs-ref","subs-ref",-1355989911),subs_ref], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"tap-subscribe","tap-subscribe",411179050),(function (p1__33858_SHARP_){
return shadow.remote.runtime.tap_support.tap_subscribe(svc,p1__33858_SHARP_);
}),new cljs.core.Keyword(null,"tap-unsubscribe","tap-unsubscribe",1183890755),(function (p1__33859_SHARP_){
return shadow.remote.runtime.tap_support.tap_unsubscribe(svc,p1__33859_SHARP_);
}),new cljs.core.Keyword(null,"request-tap-history","request-tap-history",-670837812),(function (p1__33860_SHARP_){
return shadow.remote.runtime.tap_support.request_tap_history(svc,p1__33860_SHARP_);
})], null),new cljs.core.Keyword(null,"on-tool-disconnect","on-tool-disconnect",693464366),(function (p1__33861_SHARP_){
return shadow.remote.runtime.tap_support.tool_disconnect(svc,p1__33861_SHARP_);
})], null));

cljs.core.add_tap(tap_fn);

return svc;
});
shadow.remote.runtime.tap_support.stop = (function shadow$remote$runtime$tap_support$stop(p__33880){
var map__33881 = p__33880;
var map__33881__$1 = cljs.core.__destructure_map(map__33881);
var svc = map__33881__$1;
var tap_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33881__$1,new cljs.core.Keyword(null,"tap-fn","tap-fn",1573556461));
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__33881__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
cljs.core.remove_tap(tap_fn);

return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.tap-support","ext","shadow.remote.runtime.tap-support/ext",1019069674));
});

//# sourceMappingURL=shadow.remote.runtime.tap_support.js.map

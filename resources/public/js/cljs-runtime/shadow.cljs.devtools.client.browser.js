goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5732__auto__ = [];
var len__5726__auto___37330 = arguments.length;
var i__5727__auto___37331 = (0);
while(true){
if((i__5727__auto___37331 < len__5726__auto___37330)){
args__5732__auto__.push((arguments[i__5727__auto___37331]));

var G__37333 = (i__5727__auto___37331 + (1));
i__5727__auto___37331 = G__37333;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [["%cshadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join(''),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [["shadow-cljs: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)].join('')], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq35934){
var G__35935 = cljs.core.first(seq35934);
var seq35934__$1 = cljs.core.next(seq35934);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__35935,seq35934__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__35946 = cljs.core.seq(sources);
var chunk__35947 = null;
var count__35948 = (0);
var i__35949 = (0);
while(true){
if((i__35949 < count__35948)){
var map__35963 = chunk__35947.cljs$core$IIndexed$_nth$arity$2(null,i__35949);
var map__35963__$1 = cljs.core.__destructure_map(map__35963);
var src = map__35963__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35963__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35963__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35963__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35963__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e35968){var e_37335 = e35968;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_37335);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_37335.message)].join('')));
}

var G__37336 = seq__35946;
var G__37337 = chunk__35947;
var G__37338 = count__35948;
var G__37339 = (i__35949 + (1));
seq__35946 = G__37336;
chunk__35947 = G__37337;
count__35948 = G__37338;
i__35949 = G__37339;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__35946);
if(temp__5804__auto__){
var seq__35946__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__35946__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__35946__$1);
var G__37340 = cljs.core.chunk_rest(seq__35946__$1);
var G__37341 = c__5525__auto__;
var G__37342 = cljs.core.count(c__5525__auto__);
var G__37343 = (0);
seq__35946 = G__37340;
chunk__35947 = G__37341;
count__35948 = G__37342;
i__35949 = G__37343;
continue;
} else {
var map__35981 = cljs.core.first(seq__35946__$1);
var map__35981__$1 = cljs.core.__destructure_map(map__35981);
var src = map__35981__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35981__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35981__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35981__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35981__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval([cljs.core.str.cljs$core$IFn$_invoke$arity$1(js),"\n//# sourceURL=",cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase),cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)].join(''));
}catch (e35982){var e_37346 = e35982;
if(shadow.cljs.devtools.client.env.log){
console.error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)].join(''),e_37346);
} else {
}

throw (new Error(["Failed to load ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name),": ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_37346.message)].join('')));
}

var G__37347 = cljs.core.next(seq__35946__$1);
var G__37348 = null;
var G__37349 = (0);
var G__37350 = (0);
seq__35946 = G__37347;
chunk__35947 = G__37348;
count__35948 = G__37349;
i__35949 = G__37350;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call async ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)].join(''));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__35983 = cljs.core.seq(js_requires);
var chunk__35984 = null;
var count__35985 = (0);
var i__35986 = (0);
while(true){
if((i__35986 < count__35985)){
var js_ns = chunk__35984.cljs$core$IIndexed$_nth$arity$2(null,i__35986);
var require_str_37353 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_37353);


var G__37354 = seq__35983;
var G__37355 = chunk__35984;
var G__37356 = count__35985;
var G__37357 = (i__35986 + (1));
seq__35983 = G__37354;
chunk__35984 = G__37355;
count__35985 = G__37356;
i__35986 = G__37357;
continue;
} else {
var temp__5804__auto__ = cljs.core.seq(seq__35983);
if(temp__5804__auto__){
var seq__35983__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__35983__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__35983__$1);
var G__37358 = cljs.core.chunk_rest(seq__35983__$1);
var G__37359 = c__5525__auto__;
var G__37360 = cljs.core.count(c__5525__auto__);
var G__37361 = (0);
seq__35983 = G__37358;
chunk__35984 = G__37359;
count__35985 = G__37360;
i__35986 = G__37361;
continue;
} else {
var js_ns = cljs.core.first(seq__35983__$1);
var require_str_37362 = ["var ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)," = shadow.js.require(\"",cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns),"\");"].join('');
shadow.cljs.devtools.client.browser.script_eval(require_str_37362);


var G__37363 = cljs.core.next(seq__35983__$1);
var G__37364 = null;
var G__37365 = (0);
var G__37366 = (0);
seq__35983 = G__37363;
chunk__35984 = G__37364;
count__35985 = G__37365;
i__35986 = G__37366;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__35988){
var map__35989 = p__35988;
var map__35989__$1 = cljs.core.__destructure_map(map__35989);
var msg = map__35989__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35989__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35989__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5480__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__35990(s__35991){
return (new cljs.core.LazySeq(null,(function (){
var s__35991__$1 = s__35991;
while(true){
var temp__5804__auto__ = cljs.core.seq(s__35991__$1);
if(temp__5804__auto__){
var xs__6360__auto__ = temp__5804__auto__;
var map__35996 = cljs.core.first(xs__6360__auto__);
var map__35996__$1 = cljs.core.__destructure_map(map__35996);
var src = map__35996__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35996__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__35996__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5476__auto__ = ((function (s__35991__$1,map__35996,map__35996__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__35989,map__35989__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__35990_$_iter__35992(s__35993){
return (new cljs.core.LazySeq(null,((function (s__35991__$1,map__35996,map__35996__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__35989,map__35989__$1,msg,info,reload_info){
return (function (){
var s__35993__$1 = s__35993;
while(true){
var temp__5804__auto____$1 = cljs.core.seq(s__35993__$1);
if(temp__5804__auto____$1){
var s__35993__$2 = temp__5804__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__35993__$2)){
var c__5478__auto__ = cljs.core.chunk_first(s__35993__$2);
var size__5479__auto__ = cljs.core.count(c__5478__auto__);
var b__35995 = cljs.core.chunk_buffer(size__5479__auto__);
if((function (){var i__35994 = (0);
while(true){
if((i__35994 < size__5479__auto__)){
var warning = cljs.core._nth(c__5478__auto__,i__35994);
cljs.core.chunk_append(b__35995,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__37376 = (i__35994 + (1));
i__35994 = G__37376;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__35995),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__35990_$_iter__35992(cljs.core.chunk_rest(s__35993__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__35995),null);
}
} else {
var warning = cljs.core.first(s__35993__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__35990_$_iter__35992(cljs.core.rest(s__35993__$2)));
}
} else {
return null;
}
break;
}
});})(s__35991__$1,map__35996,map__35996__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__35989,map__35989__$1,msg,info,reload_info))
,null,null));
});})(s__35991__$1,map__35996,map__35996__$1,src,resource_name,warnings,xs__6360__auto__,temp__5804__auto__,map__35989,map__35989__$1,msg,info,reload_info))
;
var fs__5477__auto__ = cljs.core.seq(iterys__5476__auto__(warnings));
if(fs__5477__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5477__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__35990(cljs.core.rest(s__35991__$1)));
} else {
var G__37378 = cljs.core.rest(s__35991__$1);
s__35991__$1 = G__37378;
continue;
}
} else {
var G__37379 = cljs.core.rest(s__35991__$1);
s__35991__$1 = G__37379;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5480__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__35997_37380 = cljs.core.seq(warnings);
var chunk__35998_37381 = null;
var count__35999_37382 = (0);
var i__36000_37383 = (0);
while(true){
if((i__36000_37383 < count__35999_37382)){
var map__36003_37384 = chunk__35998_37381.cljs$core$IIndexed$_nth$arity$2(null,i__36000_37383);
var map__36003_37385__$1 = cljs.core.__destructure_map(map__36003_37384);
var w_37386 = map__36003_37385__$1;
var msg_37387__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003_37385__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_37388 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003_37385__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_37389 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003_37385__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_37390 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36003_37385__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_37390)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_37388),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_37389),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_37387__$1)].join(''));


var G__37395 = seq__35997_37380;
var G__37396 = chunk__35998_37381;
var G__37397 = count__35999_37382;
var G__37398 = (i__36000_37383 + (1));
seq__35997_37380 = G__37395;
chunk__35998_37381 = G__37396;
count__35999_37382 = G__37397;
i__36000_37383 = G__37398;
continue;
} else {
var temp__5804__auto___37400 = cljs.core.seq(seq__35997_37380);
if(temp__5804__auto___37400){
var seq__35997_37402__$1 = temp__5804__auto___37400;
if(cljs.core.chunked_seq_QMARK_(seq__35997_37402__$1)){
var c__5525__auto___37404 = cljs.core.chunk_first(seq__35997_37402__$1);
var G__37406 = cljs.core.chunk_rest(seq__35997_37402__$1);
var G__37407 = c__5525__auto___37404;
var G__37408 = cljs.core.count(c__5525__auto___37404);
var G__37409 = (0);
seq__35997_37380 = G__37406;
chunk__35998_37381 = G__37407;
count__35999_37382 = G__37408;
i__36000_37383 = G__37409;
continue;
} else {
var map__36004_37411 = cljs.core.first(seq__35997_37402__$1);
var map__36004_37412__$1 = cljs.core.__destructure_map(map__36004_37411);
var w_37413 = map__36004_37412__$1;
var msg_37414__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004_37412__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_37415 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004_37412__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_37416 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004_37412__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_37417 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36004_37412__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn(["BUILD-WARNING in ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_37417)," at [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_37415),":",cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_37416),"]\n\t",cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_37414__$1)].join(''));


var G__37418 = cljs.core.next(seq__35997_37402__$1);
var G__37419 = null;
var G__37420 = (0);
var G__37421 = (0);
seq__35997_37380 = G__37418;
chunk__35998_37381 = G__37419;
count__35999_37382 = G__37420;
i__36000_37383 = G__37421;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__35987_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__35987_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,[rel_new,"?"].join(''))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5000__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5000__auto__){
var and__5000__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5000__auto____$1){
return cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__36006 = node_uri;
G__36006.setQuery(null);

G__36006.setPath(new$);

return G__36006;
})());
} else {
return and__5000__auto____$1;
}
} else {
return and__5000__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__36007){
var map__36008 = p__36007;
var map__36008__$1 = cljs.core.__destructure_map(map__36008);
var msg = map__36008__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36008__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36008__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__36009 = cljs.core.seq(updates);
var chunk__36011 = null;
var count__36012 = (0);
var i__36013 = (0);
while(true){
if((i__36013 < count__36012)){
var path = chunk__36011.cljs$core$IIndexed$_nth$arity$2(null,i__36013);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__36421_37435 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__36425_37436 = null;
var count__36426_37437 = (0);
var i__36427_37438 = (0);
while(true){
if((i__36427_37438 < count__36426_37437)){
var node_37439 = chunk__36425_37436.cljs$core$IIndexed$_nth$arity$2(null,i__36427_37438);
if(cljs.core.not(node_37439.shadow$old)){
var path_match_37440 = shadow.cljs.devtools.client.browser.match_paths(node_37439.getAttribute("href"),path);
if(cljs.core.truth_(path_match_37440)){
var new_link_37441 = (function (){var G__36670 = node_37439.cloneNode(true);
G__36670.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_37440),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__36670;
})();
(node_37439.shadow$old = true);

(new_link_37441.onload = ((function (seq__36421_37435,chunk__36425_37436,count__36426_37437,i__36427_37438,seq__36009,chunk__36011,count__36012,i__36013,new_link_37441,path_match_37440,node_37439,path,map__36008,map__36008__$1,msg,updates,reload_info){
return (function (e){
var seq__36672_37444 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__36674_37445 = null;
var count__36675_37446 = (0);
var i__36676_37447 = (0);
while(true){
if((i__36676_37447 < count__36675_37446)){
var map__36758_37453 = chunk__36674_37445.cljs$core$IIndexed$_nth$arity$2(null,i__36676_37447);
var map__36758_37454__$1 = cljs.core.__destructure_map(map__36758_37453);
var task_37455 = map__36758_37454__$1;
var fn_str_37456 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36758_37454__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37457 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36758_37454__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37458 = goog.getObjectByName(fn_str_37456,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37457)].join(''));

(fn_obj_37458.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37458.cljs$core$IFn$_invoke$arity$2(path,new_link_37441) : fn_obj_37458.call(null,path,new_link_37441));


var G__37462 = seq__36672_37444;
var G__37463 = chunk__36674_37445;
var G__37464 = count__36675_37446;
var G__37465 = (i__36676_37447 + (1));
seq__36672_37444 = G__37462;
chunk__36674_37445 = G__37463;
count__36675_37446 = G__37464;
i__36676_37447 = G__37465;
continue;
} else {
var temp__5804__auto___37466 = cljs.core.seq(seq__36672_37444);
if(temp__5804__auto___37466){
var seq__36672_37468__$1 = temp__5804__auto___37466;
if(cljs.core.chunked_seq_QMARK_(seq__36672_37468__$1)){
var c__5525__auto___37469 = cljs.core.chunk_first(seq__36672_37468__$1);
var G__37471 = cljs.core.chunk_rest(seq__36672_37468__$1);
var G__37472 = c__5525__auto___37469;
var G__37473 = cljs.core.count(c__5525__auto___37469);
var G__37474 = (0);
seq__36672_37444 = G__37471;
chunk__36674_37445 = G__37472;
count__36675_37446 = G__37473;
i__36676_37447 = G__37474;
continue;
} else {
var map__36788_37475 = cljs.core.first(seq__36672_37468__$1);
var map__36788_37476__$1 = cljs.core.__destructure_map(map__36788_37475);
var task_37477 = map__36788_37476__$1;
var fn_str_37478 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36788_37476__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37479 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36788_37476__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37480 = goog.getObjectByName(fn_str_37478,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37479)].join(''));

(fn_obj_37480.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37480.cljs$core$IFn$_invoke$arity$2(path,new_link_37441) : fn_obj_37480.call(null,path,new_link_37441));


var G__37483 = cljs.core.next(seq__36672_37468__$1);
var G__37484 = null;
var G__37485 = (0);
var G__37486 = (0);
seq__36672_37444 = G__37483;
chunk__36674_37445 = G__37484;
count__36675_37446 = G__37485;
i__36676_37447 = G__37486;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_37439);
});})(seq__36421_37435,chunk__36425_37436,count__36426_37437,i__36427_37438,seq__36009,chunk__36011,count__36012,i__36013,new_link_37441,path_match_37440,node_37439,path,map__36008,map__36008__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_37440], 0));

goog.dom.insertSiblingAfter(new_link_37441,node_37439);


var G__37489 = seq__36421_37435;
var G__37490 = chunk__36425_37436;
var G__37491 = count__36426_37437;
var G__37492 = (i__36427_37438 + (1));
seq__36421_37435 = G__37489;
chunk__36425_37436 = G__37490;
count__36426_37437 = G__37491;
i__36427_37438 = G__37492;
continue;
} else {
var G__37494 = seq__36421_37435;
var G__37495 = chunk__36425_37436;
var G__37496 = count__36426_37437;
var G__37497 = (i__36427_37438 + (1));
seq__36421_37435 = G__37494;
chunk__36425_37436 = G__37495;
count__36426_37437 = G__37496;
i__36427_37438 = G__37497;
continue;
}
} else {
var G__37498 = seq__36421_37435;
var G__37499 = chunk__36425_37436;
var G__37500 = count__36426_37437;
var G__37501 = (i__36427_37438 + (1));
seq__36421_37435 = G__37498;
chunk__36425_37436 = G__37499;
count__36426_37437 = G__37500;
i__36427_37438 = G__37501;
continue;
}
} else {
var temp__5804__auto___37502 = cljs.core.seq(seq__36421_37435);
if(temp__5804__auto___37502){
var seq__36421_37503__$1 = temp__5804__auto___37502;
if(cljs.core.chunked_seq_QMARK_(seq__36421_37503__$1)){
var c__5525__auto___37504 = cljs.core.chunk_first(seq__36421_37503__$1);
var G__37505 = cljs.core.chunk_rest(seq__36421_37503__$1);
var G__37506 = c__5525__auto___37504;
var G__37507 = cljs.core.count(c__5525__auto___37504);
var G__37508 = (0);
seq__36421_37435 = G__37505;
chunk__36425_37436 = G__37506;
count__36426_37437 = G__37507;
i__36427_37438 = G__37508;
continue;
} else {
var node_37509 = cljs.core.first(seq__36421_37503__$1);
if(cljs.core.not(node_37509.shadow$old)){
var path_match_37510 = shadow.cljs.devtools.client.browser.match_paths(node_37509.getAttribute("href"),path);
if(cljs.core.truth_(path_match_37510)){
var new_link_37512 = (function (){var G__36822 = node_37509.cloneNode(true);
G__36822.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_37510),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__36822;
})();
(node_37509.shadow$old = true);

(new_link_37512.onload = ((function (seq__36421_37435,chunk__36425_37436,count__36426_37437,i__36427_37438,seq__36009,chunk__36011,count__36012,i__36013,new_link_37512,path_match_37510,node_37509,seq__36421_37503__$1,temp__5804__auto___37502,path,map__36008,map__36008__$1,msg,updates,reload_info){
return (function (e){
var seq__36856_37513 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__36858_37514 = null;
var count__36859_37515 = (0);
var i__36860_37516 = (0);
while(true){
if((i__36860_37516 < count__36859_37515)){
var map__36887_37518 = chunk__36858_37514.cljs$core$IIndexed$_nth$arity$2(null,i__36860_37516);
var map__36887_37519__$1 = cljs.core.__destructure_map(map__36887_37518);
var task_37520 = map__36887_37519__$1;
var fn_str_37521 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36887_37519__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37522 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36887_37519__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37524 = goog.getObjectByName(fn_str_37521,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37522)].join(''));

(fn_obj_37524.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37524.cljs$core$IFn$_invoke$arity$2(path,new_link_37512) : fn_obj_37524.call(null,path,new_link_37512));


var G__37526 = seq__36856_37513;
var G__37527 = chunk__36858_37514;
var G__37528 = count__36859_37515;
var G__37529 = (i__36860_37516 + (1));
seq__36856_37513 = G__37526;
chunk__36858_37514 = G__37527;
count__36859_37515 = G__37528;
i__36860_37516 = G__37529;
continue;
} else {
var temp__5804__auto___37530__$1 = cljs.core.seq(seq__36856_37513);
if(temp__5804__auto___37530__$1){
var seq__36856_37532__$1 = temp__5804__auto___37530__$1;
if(cljs.core.chunked_seq_QMARK_(seq__36856_37532__$1)){
var c__5525__auto___37533 = cljs.core.chunk_first(seq__36856_37532__$1);
var G__37534 = cljs.core.chunk_rest(seq__36856_37532__$1);
var G__37535 = c__5525__auto___37533;
var G__37536 = cljs.core.count(c__5525__auto___37533);
var G__37537 = (0);
seq__36856_37513 = G__37534;
chunk__36858_37514 = G__37535;
count__36859_37515 = G__37536;
i__36860_37516 = G__37537;
continue;
} else {
var map__36888_37539 = cljs.core.first(seq__36856_37532__$1);
var map__36888_37540__$1 = cljs.core.__destructure_map(map__36888_37539);
var task_37541 = map__36888_37540__$1;
var fn_str_37542 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36888_37540__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37543 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__36888_37540__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37546 = goog.getObjectByName(fn_str_37542,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37543)].join(''));

(fn_obj_37546.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37546.cljs$core$IFn$_invoke$arity$2(path,new_link_37512) : fn_obj_37546.call(null,path,new_link_37512));


var G__37548 = cljs.core.next(seq__36856_37532__$1);
var G__37549 = null;
var G__37550 = (0);
var G__37551 = (0);
seq__36856_37513 = G__37548;
chunk__36858_37514 = G__37549;
count__36859_37515 = G__37550;
i__36860_37516 = G__37551;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_37509);
});})(seq__36421_37435,chunk__36425_37436,count__36426_37437,i__36427_37438,seq__36009,chunk__36011,count__36012,i__36013,new_link_37512,path_match_37510,node_37509,seq__36421_37503__$1,temp__5804__auto___37502,path,map__36008,map__36008__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_37510], 0));

goog.dom.insertSiblingAfter(new_link_37512,node_37509);


var G__37552 = cljs.core.next(seq__36421_37503__$1);
var G__37553 = null;
var G__37554 = (0);
var G__37555 = (0);
seq__36421_37435 = G__37552;
chunk__36425_37436 = G__37553;
count__36426_37437 = G__37554;
i__36427_37438 = G__37555;
continue;
} else {
var G__37556 = cljs.core.next(seq__36421_37503__$1);
var G__37557 = null;
var G__37558 = (0);
var G__37559 = (0);
seq__36421_37435 = G__37556;
chunk__36425_37436 = G__37557;
count__36426_37437 = G__37558;
i__36427_37438 = G__37559;
continue;
}
} else {
var G__37561 = cljs.core.next(seq__36421_37503__$1);
var G__37562 = null;
var G__37563 = (0);
var G__37564 = (0);
seq__36421_37435 = G__37561;
chunk__36425_37436 = G__37562;
count__36426_37437 = G__37563;
i__36427_37438 = G__37564;
continue;
}
}
} else {
}
}
break;
}


var G__37565 = seq__36009;
var G__37566 = chunk__36011;
var G__37567 = count__36012;
var G__37568 = (i__36013 + (1));
seq__36009 = G__37565;
chunk__36011 = G__37566;
count__36012 = G__37567;
i__36013 = G__37568;
continue;
} else {
var G__37569 = seq__36009;
var G__37570 = chunk__36011;
var G__37571 = count__36012;
var G__37572 = (i__36013 + (1));
seq__36009 = G__37569;
chunk__36011 = G__37570;
count__36012 = G__37571;
i__36013 = G__37572;
continue;
}
} else {
var temp__5804__auto__ = cljs.core.seq(seq__36009);
if(temp__5804__auto__){
var seq__36009__$1 = temp__5804__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__36009__$1)){
var c__5525__auto__ = cljs.core.chunk_first(seq__36009__$1);
var G__37574 = cljs.core.chunk_rest(seq__36009__$1);
var G__37575 = c__5525__auto__;
var G__37576 = cljs.core.count(c__5525__auto__);
var G__37577 = (0);
seq__36009 = G__37574;
chunk__36011 = G__37575;
count__36012 = G__37576;
i__36013 = G__37577;
continue;
} else {
var path = cljs.core.first(seq__36009__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__36901_37578 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__36908_37579 = null;
var count__36909_37580 = (0);
var i__36910_37581 = (0);
while(true){
if((i__36910_37581 < count__36909_37580)){
var node_37583 = chunk__36908_37579.cljs$core$IIndexed$_nth$arity$2(null,i__36910_37581);
if(cljs.core.not(node_37583.shadow$old)){
var path_match_37586 = shadow.cljs.devtools.client.browser.match_paths(node_37583.getAttribute("href"),path);
if(cljs.core.truth_(path_match_37586)){
var new_link_37588 = (function (){var G__37025 = node_37583.cloneNode(true);
G__37025.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_37586),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__37025;
})();
(node_37583.shadow$old = true);

(new_link_37588.onload = ((function (seq__36901_37578,chunk__36908_37579,count__36909_37580,i__36910_37581,seq__36009,chunk__36011,count__36012,i__36013,new_link_37588,path_match_37586,node_37583,path,seq__36009__$1,temp__5804__auto__,map__36008,map__36008__$1,msg,updates,reload_info){
return (function (e){
var seq__37037_37593 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__37039_37594 = null;
var count__37040_37595 = (0);
var i__37041_37596 = (0);
while(true){
if((i__37041_37596 < count__37040_37595)){
var map__37062_37597 = chunk__37039_37594.cljs$core$IIndexed$_nth$arity$2(null,i__37041_37596);
var map__37062_37598__$1 = cljs.core.__destructure_map(map__37062_37597);
var task_37599 = map__37062_37598__$1;
var fn_str_37600 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37062_37598__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37601 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37062_37598__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37602 = goog.getObjectByName(fn_str_37600,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37601)].join(''));

(fn_obj_37602.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37602.cljs$core$IFn$_invoke$arity$2(path,new_link_37588) : fn_obj_37602.call(null,path,new_link_37588));


var G__37603 = seq__37037_37593;
var G__37604 = chunk__37039_37594;
var G__37605 = count__37040_37595;
var G__37606 = (i__37041_37596 + (1));
seq__37037_37593 = G__37603;
chunk__37039_37594 = G__37604;
count__37040_37595 = G__37605;
i__37041_37596 = G__37606;
continue;
} else {
var temp__5804__auto___37607__$1 = cljs.core.seq(seq__37037_37593);
if(temp__5804__auto___37607__$1){
var seq__37037_37608__$1 = temp__5804__auto___37607__$1;
if(cljs.core.chunked_seq_QMARK_(seq__37037_37608__$1)){
var c__5525__auto___37609 = cljs.core.chunk_first(seq__37037_37608__$1);
var G__37610 = cljs.core.chunk_rest(seq__37037_37608__$1);
var G__37611 = c__5525__auto___37609;
var G__37612 = cljs.core.count(c__5525__auto___37609);
var G__37613 = (0);
seq__37037_37593 = G__37610;
chunk__37039_37594 = G__37611;
count__37040_37595 = G__37612;
i__37041_37596 = G__37613;
continue;
} else {
var map__37078_37616 = cljs.core.first(seq__37037_37608__$1);
var map__37078_37617__$1 = cljs.core.__destructure_map(map__37078_37616);
var task_37618 = map__37078_37617__$1;
var fn_str_37619 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37078_37617__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37620 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37078_37617__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37622 = goog.getObjectByName(fn_str_37619,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37620)].join(''));

(fn_obj_37622.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37622.cljs$core$IFn$_invoke$arity$2(path,new_link_37588) : fn_obj_37622.call(null,path,new_link_37588));


var G__37624 = cljs.core.next(seq__37037_37608__$1);
var G__37625 = null;
var G__37626 = (0);
var G__37627 = (0);
seq__37037_37593 = G__37624;
chunk__37039_37594 = G__37625;
count__37040_37595 = G__37626;
i__37041_37596 = G__37627;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_37583);
});})(seq__36901_37578,chunk__36908_37579,count__36909_37580,i__36910_37581,seq__36009,chunk__36011,count__36012,i__36013,new_link_37588,path_match_37586,node_37583,path,seq__36009__$1,temp__5804__auto__,map__36008,map__36008__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_37586], 0));

goog.dom.insertSiblingAfter(new_link_37588,node_37583);


var G__37631 = seq__36901_37578;
var G__37632 = chunk__36908_37579;
var G__37633 = count__36909_37580;
var G__37634 = (i__36910_37581 + (1));
seq__36901_37578 = G__37631;
chunk__36908_37579 = G__37632;
count__36909_37580 = G__37633;
i__36910_37581 = G__37634;
continue;
} else {
var G__37636 = seq__36901_37578;
var G__37637 = chunk__36908_37579;
var G__37638 = count__36909_37580;
var G__37639 = (i__36910_37581 + (1));
seq__36901_37578 = G__37636;
chunk__36908_37579 = G__37637;
count__36909_37580 = G__37638;
i__36910_37581 = G__37639;
continue;
}
} else {
var G__37641 = seq__36901_37578;
var G__37642 = chunk__36908_37579;
var G__37643 = count__36909_37580;
var G__37644 = (i__36910_37581 + (1));
seq__36901_37578 = G__37641;
chunk__36908_37579 = G__37642;
count__36909_37580 = G__37643;
i__36910_37581 = G__37644;
continue;
}
} else {
var temp__5804__auto___37645__$1 = cljs.core.seq(seq__36901_37578);
if(temp__5804__auto___37645__$1){
var seq__36901_37646__$1 = temp__5804__auto___37645__$1;
if(cljs.core.chunked_seq_QMARK_(seq__36901_37646__$1)){
var c__5525__auto___37647 = cljs.core.chunk_first(seq__36901_37646__$1);
var G__37648 = cljs.core.chunk_rest(seq__36901_37646__$1);
var G__37649 = c__5525__auto___37647;
var G__37650 = cljs.core.count(c__5525__auto___37647);
var G__37651 = (0);
seq__36901_37578 = G__37648;
chunk__36908_37579 = G__37649;
count__36909_37580 = G__37650;
i__36910_37581 = G__37651;
continue;
} else {
var node_37652 = cljs.core.first(seq__36901_37646__$1);
if(cljs.core.not(node_37652.shadow$old)){
var path_match_37653 = shadow.cljs.devtools.client.browser.match_paths(node_37652.getAttribute("href"),path);
if(cljs.core.truth_(path_match_37653)){
var new_link_37654 = (function (){var G__37084 = node_37652.cloneNode(true);
G__37084.setAttribute("href",[cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_37653),"?r=",cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())].join(''));

return G__37084;
})();
(node_37652.shadow$old = true);

(new_link_37654.onload = ((function (seq__36901_37578,chunk__36908_37579,count__36909_37580,i__36910_37581,seq__36009,chunk__36011,count__36012,i__36013,new_link_37654,path_match_37653,node_37652,seq__36901_37646__$1,temp__5804__auto___37645__$1,path,seq__36009__$1,temp__5804__auto__,map__36008,map__36008__$1,msg,updates,reload_info){
return (function (e){
var seq__37091_37657 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__37093_37658 = null;
var count__37094_37659 = (0);
var i__37095_37660 = (0);
while(true){
if((i__37095_37660 < count__37094_37659)){
var map__37146_37663 = chunk__37093_37658.cljs$core$IIndexed$_nth$arity$2(null,i__37095_37660);
var map__37146_37664__$1 = cljs.core.__destructure_map(map__37146_37663);
var task_37665 = map__37146_37664__$1;
var fn_str_37666 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37146_37664__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37667 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37146_37664__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37669 = goog.getObjectByName(fn_str_37666,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37667)].join(''));

(fn_obj_37669.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37669.cljs$core$IFn$_invoke$arity$2(path,new_link_37654) : fn_obj_37669.call(null,path,new_link_37654));


var G__37670 = seq__37091_37657;
var G__37671 = chunk__37093_37658;
var G__37672 = count__37094_37659;
var G__37673 = (i__37095_37660 + (1));
seq__37091_37657 = G__37670;
chunk__37093_37658 = G__37671;
count__37094_37659 = G__37672;
i__37095_37660 = G__37673;
continue;
} else {
var temp__5804__auto___37674__$2 = cljs.core.seq(seq__37091_37657);
if(temp__5804__auto___37674__$2){
var seq__37091_37675__$1 = temp__5804__auto___37674__$2;
if(cljs.core.chunked_seq_QMARK_(seq__37091_37675__$1)){
var c__5525__auto___37676 = cljs.core.chunk_first(seq__37091_37675__$1);
var G__37677 = cljs.core.chunk_rest(seq__37091_37675__$1);
var G__37678 = c__5525__auto___37676;
var G__37679 = cljs.core.count(c__5525__auto___37676);
var G__37680 = (0);
seq__37091_37657 = G__37677;
chunk__37093_37658 = G__37678;
count__37094_37659 = G__37679;
i__37095_37660 = G__37680;
continue;
} else {
var map__37165_37681 = cljs.core.first(seq__37091_37675__$1);
var map__37165_37682__$1 = cljs.core.__destructure_map(map__37165_37681);
var task_37683 = map__37165_37682__$1;
var fn_str_37684 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37165_37682__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_37685 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37165_37682__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_37688 = goog.getObjectByName(fn_str_37684,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg(["call ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_37685)].join(''));

(fn_obj_37688.cljs$core$IFn$_invoke$arity$2 ? fn_obj_37688.cljs$core$IFn$_invoke$arity$2(path,new_link_37654) : fn_obj_37688.call(null,path,new_link_37654));


var G__37690 = cljs.core.next(seq__37091_37675__$1);
var G__37691 = null;
var G__37692 = (0);
var G__37693 = (0);
seq__37091_37657 = G__37690;
chunk__37093_37658 = G__37691;
count__37094_37659 = G__37692;
i__37095_37660 = G__37693;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_37652);
});})(seq__36901_37578,chunk__36908_37579,count__36909_37580,i__36910_37581,seq__36009,chunk__36011,count__36012,i__36013,new_link_37654,path_match_37653,node_37652,seq__36901_37646__$1,temp__5804__auto___37645__$1,path,seq__36009__$1,temp__5804__auto__,map__36008,map__36008__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_37653], 0));

goog.dom.insertSiblingAfter(new_link_37654,node_37652);


var G__37696 = cljs.core.next(seq__36901_37646__$1);
var G__37697 = null;
var G__37698 = (0);
var G__37699 = (0);
seq__36901_37578 = G__37696;
chunk__36908_37579 = G__37697;
count__36909_37580 = G__37698;
i__36910_37581 = G__37699;
continue;
} else {
var G__37700 = cljs.core.next(seq__36901_37646__$1);
var G__37701 = null;
var G__37702 = (0);
var G__37703 = (0);
seq__36901_37578 = G__37700;
chunk__36908_37579 = G__37701;
count__36909_37580 = G__37702;
i__36910_37581 = G__37703;
continue;
}
} else {
var G__37704 = cljs.core.next(seq__36901_37646__$1);
var G__37705 = null;
var G__37706 = (0);
var G__37707 = (0);
seq__36901_37578 = G__37704;
chunk__36908_37579 = G__37705;
count__36909_37580 = G__37706;
i__36910_37581 = G__37707;
continue;
}
}
} else {
}
}
break;
}


var G__37708 = cljs.core.next(seq__36009__$1);
var G__37709 = null;
var G__37710 = (0);
var G__37711 = (0);
seq__36009 = G__37708;
chunk__36011 = G__37709;
count__36012 = G__37710;
i__36013 = G__37711;
continue;
} else {
var G__37712 = cljs.core.next(seq__36009__$1);
var G__37713 = null;
var G__37714 = (0);
var G__37715 = (0);
seq__36009 = G__37712;
chunk__36011 = G__37713;
count__36012 = G__37714;
i__36013 = G__37715;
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
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),[(cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null)))))))," ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)," [",cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM),"]"].join(''),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__37235 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__37235) : success.call(null,G__37235));
}catch (e37229){var e = e37229;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__37255,success,fail){
var map__37264 = p__37255;
var map__37264__$1 = cljs.core.__destructure_map(map__37264);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37264__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__37273 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__37273) : success.call(null,G__37273));
}catch (e37271){var e = e37271;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__37274,done,error){
var map__37275 = p__37274;
var map__37275__$1 = cljs.core.__destructure_map(map__37275);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37275__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__37277,done,error){
var map__37278 = p__37277;
var map__37278__$1 = cljs.core.__destructure_map(map__37278);
var msg = map__37278__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37278__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37278__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37278__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__37280){
var map__37281 = p__37280;
var map__37281__$1 = cljs.core.__destructure_map(map__37281);
var src = map__37281__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37281__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5000__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5000__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5000__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__37284 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__37284) : done.call(null,G__37284));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__37285){
var map__37286 = p__37285;
var map__37286__$1 = cljs.core.__destructure_map(map__37286);
var msg__$1 = map__37286__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37286__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e37288){var ex = e37288;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__37292){
var map__37293 = p__37292;
var map__37293__$1 = cljs.core.__destructure_map(map__37293);
var env = map__37293__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37293__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg(["#",cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))," ready!"].join(''));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error(["Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."," Is the watch for this build running?"].join(''));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__37306){
var map__37308 = p__37306;
var map__37308__$1 = cljs.core.__destructure_map(map__37308);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37308__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37308__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__37313){
var map__37314 = p__37313;
var map__37314__$1 = cljs.core.__destructure_map(map__37314);
var svc = map__37314__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__37314__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map

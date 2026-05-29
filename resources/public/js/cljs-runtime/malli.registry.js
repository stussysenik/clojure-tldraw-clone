goog.provide('malli.registry');
/**
 * @define {string}
 */
malli.registry.mode = goog.define("malli.registry.mode","default");
/**
 * @define {string}
 */
malli.registry.type = goog.define("malli.registry.type","default");

/**
 * @interface
 */
malli.registry.Registry = function(){};

var malli$registry$Registry$_schema$dyn_22735 = (function (this$,type){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (malli.registry._schema[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5351__auto__.call(null,this$,type));
} else {
var m__5349__auto__ = (malli.registry._schema["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5349__auto__.call(null,this$,type));
} else {
throw cljs.core.missing_protocol("Registry.-schema",this$);
}
}
});
/**
 * returns the schema from a registry
 */
malli.registry._schema = (function malli$registry$_schema(this$,type){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schema$arity$2 == null)))))){
return this$.malli$registry$Registry$_schema$arity$2(this$,type);
} else {
return malli$registry$Registry$_schema$dyn_22735(this$,type);
}
});

var malli$registry$Registry$_schemas$dyn_22736 = (function (this$){
var x__5350__auto__ = (((this$ == null))?null:this$);
var m__5351__auto__ = (malli.registry._schemas[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5351__auto__.call(null,this$));
} else {
var m__5349__auto__ = (malli.registry._schemas["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5349__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("Registry.-schemas",this$);
}
}
});
/**
 * returns all schemas from a registry
 */
malli.registry._schemas = (function malli$registry$_schemas(this$){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schemas$arity$1 == null)))))){
return this$.malli$registry$Registry$_schemas$arity$1(this$);
} else {
return malli$registry$Registry$_schemas$dyn_22736(this$);
}
});

malli.registry.registry_QMARK_ = (function malli$registry$registry_QMARK_(x){
if((!((x == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === x.malli$registry$Registry$)))){
return true;
} else {
return false;
}
} else {
return false;
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22484 = (function (m,fm,meta22485){
this.m = m;
this.fm = fm;
this.meta22485 = meta22485;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22484.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22486,meta22485__$1){
var self__ = this;
var _22486__$1 = this;
return (new malli.registry.t_malli$registry22484(self__.m,self__.fm,meta22485__$1));
}));

(malli.registry.t_malli$registry22484.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22486){
var self__ = this;
var _22486__$1 = this;
return self__.meta22485;
}));

(malli.registry.t_malli$registry22484.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22484.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return self__.fm.get(type);
}));

(malli.registry.t_malli$registry22484.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry22484.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"fm","fm",-1190690268,null),new cljs.core.Symbol(null,"meta22485","meta22485",-2035461602,null)], null);
}));

(malli.registry.t_malli$registry22484.cljs$lang$type = true);

(malli.registry.t_malli$registry22484.cljs$lang$ctorStr = "malli.registry/t_malli$registry22484");

(malli.registry.t_malli$registry22484.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22484");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22484.
 */
malli.registry.__GT_t_malli$registry22484 = (function malli$registry$__GT_t_malli$registry22484(m,fm,meta22485){
return (new malli.registry.t_malli$registry22484(m,fm,meta22485));
});


malli.registry.fast_registry = (function malli$registry$fast_registry(m){
var fm = m;
return (new malli.registry.t_malli$registry22484(m,fm,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22529 = (function (m,meta22530){
this.m = m;
this.meta22530 = meta22530;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22529.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22531,meta22530__$1){
var self__ = this;
var _22531__$1 = this;
return (new malli.registry.t_malli$registry22529(self__.m,meta22530__$1));
}));

(malli.registry.t_malli$registry22529.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22531){
var self__ = this;
var _22531__$1 = this;
return self__.meta22530;
}));

(malli.registry.t_malli$registry22529.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22529.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return (self__.m.cljs$core$IFn$_invoke$arity$1 ? self__.m.cljs$core$IFn$_invoke$arity$1(type) : self__.m.call(null,type));
}));

(malli.registry.t_malli$registry22529.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry22529.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"meta22530","meta22530",-45987209,null)], null);
}));

(malli.registry.t_malli$registry22529.cljs$lang$type = true);

(malli.registry.t_malli$registry22529.cljs$lang$ctorStr = "malli.registry/t_malli$registry22529");

(malli.registry.t_malli$registry22529.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22529");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22529.
 */
malli.registry.__GT_t_malli$registry22529 = (function malli$registry$__GT_t_malli$registry22529(m,meta22530){
return (new malli.registry.t_malli$registry22529(m,meta22530));
});


malli.registry.simple_registry = (function malli$registry$simple_registry(m){
return (new malli.registry.t_malli$registry22529(m,cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry.registry = (function malli$registry$registry(_QMARK_registry){
if((_QMARK_registry == null)){
return null;
} else {
if(malli.registry.registry_QMARK_(_QMARK_registry)){
return _QMARK_registry;
} else {
if(cljs.core.map_QMARK_(_QMARK_registry)){
return malli.registry.simple_registry(_QMARK_registry);
} else {
if((((!((_QMARK_registry == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === _QMARK_registry.malli$registry$Registry$))))?true:(((!_QMARK_registry.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry):false)):cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry))){
return _QMARK_registry;
} else {
return null;
}
}
}
}
});
malli.registry.registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(malli.registry.simple_registry(cljs.core.PersistentArrayMap.EMPTY));
malli.registry.set_default_registry_BANG_ = (function malli$registry$set_default_registry_BANG_(_QMARK_registry){
if((!((malli.registry.mode === "strict")))){
return cljs.core.reset_BANG_(malli.registry.registry_STAR_,malli.registry.registry(_QMARK_registry));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("can't set default registry, invalid mode",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),malli.registry.mode,new cljs.core.Keyword(null,"type","type",1174270348),malli.registry.type], null));
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22585 = (function (meta22586){
this.meta22586 = meta22586;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22585.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22587,meta22586__$1){
var self__ = this;
var _22587__$1 = this;
return (new malli.registry.t_malli$registry22585(meta22586__$1));
}));

(malli.registry.t_malli$registry22585.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22587){
var self__ = this;
var _22587__$1 = this;
return self__.meta22586;
}));

(malli.registry.t_malli$registry22585.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22585.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(cljs.core.deref(malli.registry.registry_STAR_),type);
}));

(malli.registry.t_malli$registry22585.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(cljs.core.deref(malli.registry.registry_STAR_));
}));

(malli.registry.t_malli$registry22585.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta22586","meta22586",-474771218,null)], null);
}));

(malli.registry.t_malli$registry22585.cljs$lang$type = true);

(malli.registry.t_malli$registry22585.cljs$lang$ctorStr = "malli.registry/t_malli$registry22585");

(malli.registry.t_malli$registry22585.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22585");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22585.
 */
malli.registry.__GT_t_malli$registry22585 = (function malli$registry$__GT_t_malli$registry22585(meta22586){
return (new malli.registry.t_malli$registry22585(meta22586));
});


malli.registry.custom_default_registry = (function malli$registry$custom_default_registry(){
return (new malli.registry.t_malli$registry22585(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22599 = (function (_QMARK_registries,registries,meta22600){
this._QMARK_registries = _QMARK_registries;
this.registries = registries;
this.meta22600 = meta22600;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22599.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22601,meta22600__$1){
var self__ = this;
var _22601__$1 = this;
return (new malli.registry.t_malli$registry22599(self__._QMARK_registries,self__.registries,meta22600__$1));
}));

(malli.registry.t_malli$registry22599.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22601){
var self__ = this;
var _22601__$1 = this;
return self__.meta22600;
}));

(malli.registry.t_malli$registry22599.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22599.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return cljs.core.some((function (p1__22597_SHARP_){
return malli.registry._schema(p1__22597_SHARP_,type);
}),self__.registries);
}));

(malli.registry.t_malli$registry22599.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(malli.registry._schemas,cljs.core.reverse(self__.registries)));
}));

(malli.registry.t_malli$registry22599.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?registries","?registries",2135368100,null),new cljs.core.Symbol(null,"registries","registries",-1366064418,null),new cljs.core.Symbol(null,"meta22600","meta22600",1319026071,null)], null);
}));

(malli.registry.t_malli$registry22599.cljs$lang$type = true);

(malli.registry.t_malli$registry22599.cljs$lang$ctorStr = "malli.registry/t_malli$registry22599");

(malli.registry.t_malli$registry22599.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22599");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22599.
 */
malli.registry.__GT_t_malli$registry22599 = (function malli$registry$__GT_t_malli$registry22599(_QMARK_registries,registries,meta22600){
return (new malli.registry.t_malli$registry22599(_QMARK_registries,registries,meta22600));
});


malli.registry.composite_registry = (function malli$registry$composite_registry(var_args){
var args__5732__auto__ = [];
var len__5726__auto___22774 = arguments.length;
var i__5727__auto___22777 = (0);
while(true){
if((i__5727__auto___22777 < len__5726__auto___22774)){
args__5732__auto__.push((arguments[i__5727__auto___22777]));

var G__22779 = (i__5727__auto___22777 + (1));
i__5727__auto___22777 = G__22779;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((0) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((0)),(0),null)):null);
return malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(argseq__5733__auto__);
});

(malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_registries){
var registries = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(malli.registry.registry,_QMARK_registries);
return (new malli.registry.t_malli$registry22599(_QMARK_registries,registries,cljs.core.PersistentArrayMap.EMPTY));
}));

(malli.registry.composite_registry.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.registry.composite_registry.cljs$lang$applyTo = (function (seq22598){
var self__5712__auto__ = this;
return self__5712__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq22598));
}));


/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22616 = (function (db,meta22617){
this.db = db;
this.meta22617 = meta22617;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22616.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22618,meta22617__$1){
var self__ = this;
var _22618__$1 = this;
return (new malli.registry.t_malli$registry22616(self__.db,meta22617__$1));
}));

(malli.registry.t_malli$registry22616.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22618){
var self__ = this;
var _22618__$1 = this;
return self__.meta22617;
}));

(malli.registry.t_malli$registry22616.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22616.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(cljs.core.deref(self__.db)),type);
}));

(malli.registry.t_malli$registry22616.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(cljs.core.deref(self__.db)));
}));

(malli.registry.t_malli$registry22616.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"db","db",-1661185010,null),new cljs.core.Symbol(null,"meta22617","meta22617",1035800950,null)], null);
}));

(malli.registry.t_malli$registry22616.cljs$lang$type = true);

(malli.registry.t_malli$registry22616.cljs$lang$ctorStr = "malli.registry/t_malli$registry22616");

(malli.registry.t_malli$registry22616.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22616");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22616.
 */
malli.registry.__GT_t_malli$registry22616 = (function malli$registry$__GT_t_malli$registry22616(db,meta22617){
return (new malli.registry.t_malli$registry22616(db,meta22617));
});


malli.registry.mutable_registry = (function malli$registry$mutable_registry(db){
return (new malli.registry.t_malli$registry22616(db,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22657 = (function (meta22658){
this.meta22658 = meta22658;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22657.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22659,meta22658__$1){
var self__ = this;
var _22659__$1 = this;
return (new malli.registry.t_malli$registry22657(meta22658__$1));
}));

(malli.registry.t_malli$registry22657.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22659){
var self__ = this;
var _22659__$1 = this;
return self__.meta22658;
}));

(malli.registry.t_malli$registry22657.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22657.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
if(cljs.core.var_QMARK_(type)){
return cljs.core.deref(type);
} else {
return null;
}
}));

(malli.registry.t_malli$registry22657.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(malli.registry.t_malli$registry22657.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta22658","meta22658",1268331184,null)], null);
}));

(malli.registry.t_malli$registry22657.cljs$lang$type = true);

(malli.registry.t_malli$registry22657.cljs$lang$ctorStr = "malli.registry/t_malli$registry22657");

(malli.registry.t_malli$registry22657.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22657");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22657.
 */
malli.registry.__GT_t_malli$registry22657 = (function malli$registry$__GT_t_malli$registry22657(meta22658){
return (new malli.registry.t_malli$registry22657(meta22658));
});


malli.registry.var_registry = (function malli$registry$var_registry(){
return (new malli.registry.t_malli$registry22657(cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry._STAR_registry_STAR_ = cljs.core.PersistentArrayMap.EMPTY;

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22678 = (function (meta22679){
this.meta22679 = meta22679;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22678.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22680,meta22679__$1){
var self__ = this;
var _22680__$1 = this;
return (new malli.registry.t_malli$registry22678(meta22679__$1));
}));

(malli.registry.t_malli$registry22678.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22680){
var self__ = this;
var _22680__$1 = this;
return self__.meta22679;
}));

(malli.registry.t_malli$registry22678.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22678.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(malli.registry._STAR_registry_STAR_),type);
}));

(malli.registry.t_malli$registry22678.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(malli.registry._STAR_registry_STAR_));
}));

(malli.registry.t_malli$registry22678.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta22679","meta22679",281845935,null)], null);
}));

(malli.registry.t_malli$registry22678.cljs$lang$type = true);

(malli.registry.t_malli$registry22678.cljs$lang$ctorStr = "malli.registry/t_malli$registry22678");

(malli.registry.t_malli$registry22678.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22678");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22678.
 */
malli.registry.__GT_t_malli$registry22678 = (function malli$registry$__GT_t_malli$registry22678(meta22679){
return (new malli.registry.t_malli$registry22678(meta22679));
});


malli.registry.dynamic_registry = (function malli$registry$dynamic_registry(){
return (new malli.registry.t_malli$registry22678(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry22691 = (function (default_registry,provider,cache_STAR_,registry_STAR_,meta22692){
this.default_registry = default_registry;
this.provider = provider;
this.cache_STAR_ = cache_STAR_;
this.registry_STAR_ = registry_STAR_;
this.meta22692 = meta22692;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry22691.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_22693,meta22692__$1){
var self__ = this;
var _22693__$1 = this;
return (new malli.registry.t_malli$registry22691(self__.default_registry,self__.provider,self__.cache_STAR_,self__.registry_STAR_,meta22692__$1));
}));

(malli.registry.t_malli$registry22691.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_22693){
var self__ = this;
var _22693__$1 = this;
return self__.meta22692;
}));

(malli.registry.t_malli$registry22691.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry22691.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,name){
var self__ = this;
var ___$1 = this;
var or__5002__auto__ = (function (){var fexpr__22696 = cljs.core.deref(self__.cache_STAR_);
return (fexpr__22696.cljs$core$IFn$_invoke$arity$1 ? fexpr__22696.cljs$core$IFn$_invoke$arity$1(name) : fexpr__22696.call(null,name));
})();
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
var temp__5804__auto__ = (function (){var G__22703 = name;
var G__22704 = cljs.core.deref(self__.registry_STAR_);
return (self__.provider.cljs$core$IFn$_invoke$arity$2 ? self__.provider.cljs$core$IFn$_invoke$arity$2(G__22703,G__22704) : self__.provider.call(null,G__22703,G__22704));
})();
if(cljs.core.truth_(temp__5804__auto__)){
var schema = temp__5804__auto__;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cache_STAR_,cljs.core.assoc,name,schema);

return schema;
} else {
return null;
}
}
}));

(malli.registry.t_malli$registry22691.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.cache_STAR_);
}));

(malli.registry.t_malli$registry22691.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"default-registry","default-registry",732204441,null),new cljs.core.Symbol(null,"provider","provider",1338474627,null),new cljs.core.Symbol(null,"cache*","cache*",-548597526,null),new cljs.core.Symbol(null,"registry*","registry*",-268031273,null),new cljs.core.Symbol(null,"meta22692","meta22692",1040492066,null)], null);
}));

(malli.registry.t_malli$registry22691.cljs$lang$type = true);

(malli.registry.t_malli$registry22691.cljs$lang$ctorStr = "malli.registry/t_malli$registry22691");

(malli.registry.t_malli$registry22691.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"malli.registry/t_malli$registry22691");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry22691.
 */
malli.registry.__GT_t_malli$registry22691 = (function malli$registry$__GT_t_malli$registry22691(default_registry,provider,cache_STAR_,registry_STAR_,meta22692){
return (new malli.registry.t_malli$registry22691(default_registry,provider,cache_STAR_,registry_STAR_,meta22692));
});


malli.registry.lazy_registry = (function malli$registry$lazy_registry(default_registry,provider){
var cache_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(default_registry);
return cljs.core.reset_BANG_(registry_STAR_,malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([default_registry,(new malli.registry.t_malli$registry22691(default_registry,provider,cache_STAR_,registry_STAR_,cljs.core.PersistentArrayMap.EMPTY))], 0)));
});
/**
 * finds a schema from a registry
 */
malli.registry.schema = (function malli$registry$schema(registry,type){
return malli.registry._schema(registry,type);
});
/**
 * finds all schemas from a registry
 */
malli.registry.schemas = (function malli$registry$schemas(registry){
return malli.registry._schemas(registry);
});

//# sourceMappingURL=malli.registry.js.map

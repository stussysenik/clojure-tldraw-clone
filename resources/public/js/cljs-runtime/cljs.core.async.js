goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async29370 = (function (f,blockable,meta29371){
this.f = f;
this.blockable = blockable;
this.meta29371 = meta29371;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_29372,meta29371__$1){
var self__ = this;
var _29372__$1 = this;
return (new cljs.core.async.t_cljs$core$async29370(self__.f,self__.blockable,meta29371__$1));
}));

(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_29372){
var self__ = this;
var _29372__$1 = this;
return self__.meta29371;
}));

(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async29370.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async29370.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta29371","meta29371",581254478,null)], null);
}));

(cljs.core.async.t_cljs$core$async29370.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async29370.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async29370");

(cljs.core.async.t_cljs$core$async29370.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async29370");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async29370.
 */
cljs.core.async.__GT_t_cljs$core$async29370 = (function cljs$core$async$__GT_t_cljs$core$async29370(f,blockable,meta29371){
return (new cljs.core.async.t_cljs$core$async29370(f,blockable,meta29371));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__29368 = arguments.length;
switch (G__29368) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async29370(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__29380 = arguments.length;
switch (G__29380) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error(["Assert failed: ","buffer must be supplied when transducer is","\n","buf-or-n"].join('')));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed. See chan for the semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__29389 = arguments.length;
switch (G__29389) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__29401 = arguments.length;
switch (G__29401) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_31846 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_31846) : fn1.call(null,val_31846));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_31846) : fn1.call(null,val_31846));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__29407 = arguments.length;
switch (G__29407) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5802__auto__)){
var ret = temp__5802__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5802__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5802__auto__)){
var retb = temp__5802__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5593__auto___31864 = n;
var x_31865 = (0);
while(true){
if((x_31865 < n__5593__auto___31864)){
(a[x_31865] = x_31865);

var G__31866 = (x_31865 + (1));
x_31865 = G__31866;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async29437 = (function (flag,meta29438){
this.flag = flag;
this.meta29438 = meta29438;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_29439,meta29438__$1){
var self__ = this;
var _29439__$1 = this;
return (new cljs.core.async.t_cljs$core$async29437(self__.flag,meta29438__$1));
}));

(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_29439){
var self__ = this;
var _29439__$1 = this;
return self__.meta29438;
}));

(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async29437.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async29437.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta29438","meta29438",-1580913136,null)], null);
}));

(cljs.core.async.t_cljs$core$async29437.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async29437.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async29437");

(cljs.core.async.t_cljs$core$async29437.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async29437");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async29437.
 */
cljs.core.async.__GT_t_cljs$core$async29437 = (function cljs$core$async$__GT_t_cljs$core$async29437(flag,meta29438){
return (new cljs.core.async.t_cljs$core$async29437(flag,meta29438));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async29437(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async29457 = (function (flag,cb,meta29458){
this.flag = flag;
this.cb = cb;
this.meta29458 = meta29458;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_29459,meta29458__$1){
var self__ = this;
var _29459__$1 = this;
return (new cljs.core.async.t_cljs$core$async29457(self__.flag,self__.cb,meta29458__$1));
}));

(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_29459){
var self__ = this;
var _29459__$1 = this;
return self__.meta29458;
}));

(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async29457.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async29457.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta29458","meta29458",-1968941550,null)], null);
}));

(cljs.core.async.t_cljs$core$async29457.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async29457.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async29457");

(cljs.core.async.t_cljs$core$async29457.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async29457");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async29457.
 */
cljs.core.async.__GT_t_cljs$core$async29457 = (function cljs$core$async$__GT_t_cljs$core$async29457(flag,cb,meta29458){
return (new cljs.core.async.t_cljs$core$async29457(flag,cb,meta29458));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async29457(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error(["Assert failed: ","alts must have at least one channel operation","\n","(pos? (count ports))"].join('')));
}

var flag = cljs.core.async.alt_flag();
var n = cljs.core.count(ports);
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,n,idxs,priority){
return (function (p1__29462_SHARP_){
var G__29464 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__29462_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__29464) : fret.call(null,G__29464));
});})(i,val,idx,port,wport,flag,n,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,n,idxs,priority){
return (function (p1__29463_SHARP_){
var G__29465 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__29463_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__29465) : fret.call(null,G__29465));
});})(i,idx,port,wport,flag,n,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5002__auto__ = wport;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return port;
}
})()], null));
} else {
var G__31891 = (i + (1));
i = G__31891;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5002__auto__ = ret;
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5804__auto__ = (function (){var and__5000__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5000__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5000__auto__;
}
})();
if(cljs.core.truth_(temp__5804__auto__)){
var got = temp__5804__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___31898 = arguments.length;
var i__5727__auto___31899 = (0);
while(true){
if((i__5727__auto___31899 < len__5726__auto___31898)){
args__5732__auto__.push((arguments[i__5727__auto___31899]));

var G__31900 = (i__5727__auto___31899 + (1));
i__5727__auto___31899 = G__31900;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((1) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5733__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__29470){
var map__29471 = p__29470;
var map__29471__$1 = cljs.core.__destructure_map(map__29471);
var opts = map__29471__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq29468){
var G__29469 = cljs.core.first(seq29468);
var seq29468__$1 = cljs.core.next(seq29468);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__29469,seq29468__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__29475 = arguments.length;
switch (G__29475) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__29288__auto___31909 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29513){
var state_val_29514 = (state_29513[(1)]);
if((state_val_29514 === (7))){
var inst_29505 = (state_29513[(2)]);
var state_29513__$1 = state_29513;
var statearr_29516_31915 = state_29513__$1;
(statearr_29516_31915[(2)] = inst_29505);

(statearr_29516_31915[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (1))){
var state_29513__$1 = state_29513;
var statearr_29521_31916 = state_29513__$1;
(statearr_29521_31916[(2)] = null);

(statearr_29521_31916[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (4))){
var inst_29484 = (state_29513[(7)]);
var inst_29484__$1 = (state_29513[(2)]);
var inst_29489 = (inst_29484__$1 == null);
var state_29513__$1 = (function (){var statearr_29523 = state_29513;
(statearr_29523[(7)] = inst_29484__$1);

return statearr_29523;
})();
if(cljs.core.truth_(inst_29489)){
var statearr_29524_31917 = state_29513__$1;
(statearr_29524_31917[(1)] = (5));

} else {
var statearr_29526_31918 = state_29513__$1;
(statearr_29526_31918[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (13))){
var state_29513__$1 = state_29513;
var statearr_29529_31919 = state_29513__$1;
(statearr_29529_31919[(2)] = null);

(statearr_29529_31919[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (6))){
var inst_29484 = (state_29513[(7)]);
var state_29513__$1 = state_29513;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29513__$1,(11),to,inst_29484);
} else {
if((state_val_29514 === (3))){
var inst_29507 = (state_29513[(2)]);
var state_29513__$1 = state_29513;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29513__$1,inst_29507);
} else {
if((state_val_29514 === (12))){
var state_29513__$1 = state_29513;
var statearr_29533_31940 = state_29513__$1;
(statearr_29533_31940[(2)] = null);

(statearr_29533_31940[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (2))){
var state_29513__$1 = state_29513;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29513__$1,(4),from);
} else {
if((state_val_29514 === (11))){
var inst_29498 = (state_29513[(2)]);
var state_29513__$1 = state_29513;
if(cljs.core.truth_(inst_29498)){
var statearr_29535_31941 = state_29513__$1;
(statearr_29535_31941[(1)] = (12));

} else {
var statearr_29536_31942 = state_29513__$1;
(statearr_29536_31942[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (9))){
var state_29513__$1 = state_29513;
var statearr_29537_31943 = state_29513__$1;
(statearr_29537_31943[(2)] = null);

(statearr_29537_31943[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (5))){
var state_29513__$1 = state_29513;
if(cljs.core.truth_(close_QMARK_)){
var statearr_29538_31945 = state_29513__$1;
(statearr_29538_31945[(1)] = (8));

} else {
var statearr_29539_31946 = state_29513__$1;
(statearr_29539_31946[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (14))){
var inst_29503 = (state_29513[(2)]);
var state_29513__$1 = state_29513;
var statearr_29540_31948 = state_29513__$1;
(statearr_29540_31948[(2)] = inst_29503);

(statearr_29540_31948[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (10))){
var inst_29495 = (state_29513[(2)]);
var state_29513__$1 = state_29513;
var statearr_29541_31949 = state_29513__$1;
(statearr_29541_31949[(2)] = inst_29495);

(statearr_29541_31949[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29514 === (8))){
var inst_29492 = cljs.core.async.close_BANG_(to);
var state_29513__$1 = state_29513;
var statearr_29542_31950 = state_29513__$1;
(statearr_29542_31950[(2)] = inst_29492);

(statearr_29542_31950[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_29544 = [null,null,null,null,null,null,null,null];
(statearr_29544[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_29544[(1)] = (1));

return statearr_29544;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_29513){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29513);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29545){var ex__28357__auto__ = e29545;
var statearr_29546_31956 = state_29513;
(statearr_29546_31956[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29513[(4)]))){
var statearr_29547_31957 = state_29513;
(statearr_29547_31957[(1)] = cljs.core.first((state_29513[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__31958 = state_29513;
state_29513 = G__31958;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_29513){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_29513);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29548 = f__29289__auto__();
(statearr_29548[(6)] = c__29288__auto___31909);

return statearr_29548;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__29550){
var vec__29551 = p__29550;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29551,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29551,(1),null);
var job = vec__29551;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__29288__auto___31971 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29560){
var state_val_29561 = (state_29560[(1)]);
if((state_val_29561 === (1))){
var state_29560__$1 = state_29560;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29560__$1,(2),res,v);
} else {
if((state_val_29561 === (2))){
var inst_29557 = (state_29560[(2)]);
var inst_29558 = cljs.core.async.close_BANG_(res);
var state_29560__$1 = (function (){var statearr_29565 = state_29560;
(statearr_29565[(7)] = inst_29557);

return statearr_29565;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_29560__$1,inst_29558);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_29566 = [null,null,null,null,null,null,null,null];
(statearr_29566[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__);

(statearr_29566[(1)] = (1));

return statearr_29566;
});
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1 = (function (state_29560){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29560);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29567){var ex__28357__auto__ = e29567;
var statearr_29568_31975 = state_29560;
(statearr_29568_31975[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29560[(4)]))){
var statearr_29569_31976 = state_29560;
(statearr_29569_31976[(1)] = cljs.core.first((state_29560[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__31977 = state_29560;
state_29560 = G__31977;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = function(state_29560){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1.call(this,state_29560);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29570 = f__29289__auto__();
(statearr_29570[(6)] = c__29288__auto___31971);

return statearr_29570;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__29572){
var vec__29573 = p__29572;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29573,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__29573,(1),null);
var job = vec__29573;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5593__auto___31981 = n;
var __31982 = (0);
while(true){
if((__31982 < n__5593__auto___31981)){
var G__29576_31983 = type;
var G__29576_31984__$1 = (((G__29576_31983 instanceof cljs.core.Keyword))?G__29576_31983.fqn:null);
switch (G__29576_31984__$1) {
case "compute":
var c__29288__auto___31986 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__31982,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = ((function (__31982,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function (state_29589){
var state_val_29590 = (state_29589[(1)]);
if((state_val_29590 === (1))){
var state_29589__$1 = state_29589;
var statearr_29593_31987 = state_29589__$1;
(statearr_29593_31987[(2)] = null);

(statearr_29593_31987[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29590 === (2))){
var state_29589__$1 = state_29589;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29589__$1,(4),jobs);
} else {
if((state_val_29590 === (3))){
var inst_29587 = (state_29589[(2)]);
var state_29589__$1 = state_29589;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29589__$1,inst_29587);
} else {
if((state_val_29590 === (4))){
var inst_29579 = (state_29589[(2)]);
var inst_29580 = process__$1(inst_29579);
var state_29589__$1 = state_29589;
if(cljs.core.truth_(inst_29580)){
var statearr_29594_31991 = state_29589__$1;
(statearr_29594_31991[(1)] = (5));

} else {
var statearr_29595_31992 = state_29589__$1;
(statearr_29595_31992[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29590 === (5))){
var state_29589__$1 = state_29589;
var statearr_29596_31996 = state_29589__$1;
(statearr_29596_31996[(2)] = null);

(statearr_29596_31996[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29590 === (6))){
var state_29589__$1 = state_29589;
var statearr_29597_31997 = state_29589__$1;
(statearr_29597_31997[(2)] = null);

(statearr_29597_31997[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29590 === (7))){
var inst_29585 = (state_29589[(2)]);
var state_29589__$1 = state_29589;
var statearr_29599_31998 = state_29589__$1;
(statearr_29599_31998[(2)] = inst_29585);

(statearr_29599_31998[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__31982,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
;
return ((function (__31982,switch__28353__auto__,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_29600 = [null,null,null,null,null,null,null];
(statearr_29600[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__);

(statearr_29600[(1)] = (1));

return statearr_29600;
});
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1 = (function (state_29589){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29589);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29601){var ex__28357__auto__ = e29601;
var statearr_29602_31999 = state_29589;
(statearr_29602_31999[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29589[(4)]))){
var statearr_29603_32000 = state_29589;
(statearr_29603_32000[(1)] = cljs.core.first((state_29589[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32001 = state_29589;
state_29589 = G__32001;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = function(state_29589){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1.call(this,state_29589);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__;
})()
;})(__31982,switch__28353__auto__,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
})();
var state__29290__auto__ = (function (){var statearr_29604 = f__29289__auto__();
(statearr_29604[(6)] = c__29288__auto___31986);

return statearr_29604;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
});})(__31982,c__29288__auto___31986,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
);


break;
case "async":
var c__29288__auto___32002 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__31982,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = ((function (__31982,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function (state_29618){
var state_val_29619 = (state_29618[(1)]);
if((state_val_29619 === (1))){
var state_29618__$1 = state_29618;
var statearr_29620_32009 = state_29618__$1;
(statearr_29620_32009[(2)] = null);

(statearr_29620_32009[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29619 === (2))){
var state_29618__$1 = state_29618;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29618__$1,(4),jobs);
} else {
if((state_val_29619 === (3))){
var inst_29616 = (state_29618[(2)]);
var state_29618__$1 = state_29618;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29618__$1,inst_29616);
} else {
if((state_val_29619 === (4))){
var inst_29608 = (state_29618[(2)]);
var inst_29609 = async(inst_29608);
var state_29618__$1 = state_29618;
if(cljs.core.truth_(inst_29609)){
var statearr_29621_32010 = state_29618__$1;
(statearr_29621_32010[(1)] = (5));

} else {
var statearr_29622_32011 = state_29618__$1;
(statearr_29622_32011[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29619 === (5))){
var state_29618__$1 = state_29618;
var statearr_29623_32012 = state_29618__$1;
(statearr_29623_32012[(2)] = null);

(statearr_29623_32012[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29619 === (6))){
var state_29618__$1 = state_29618;
var statearr_29624_32013 = state_29618__$1;
(statearr_29624_32013[(2)] = null);

(statearr_29624_32013[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29619 === (7))){
var inst_29614 = (state_29618[(2)]);
var state_29618__$1 = state_29618;
var statearr_29625_32014 = state_29618__$1;
(statearr_29625_32014[(2)] = inst_29614);

(statearr_29625_32014[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__31982,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
;
return ((function (__31982,switch__28353__auto__,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_29626 = [null,null,null,null,null,null,null];
(statearr_29626[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__);

(statearr_29626[(1)] = (1));

return statearr_29626;
});
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1 = (function (state_29618){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29618);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29627){var ex__28357__auto__ = e29627;
var statearr_29628_32022 = state_29618;
(statearr_29628_32022[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29618[(4)]))){
var statearr_29629_32023 = state_29618;
(statearr_29629_32023[(1)] = cljs.core.first((state_29618[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32024 = state_29618;
state_29618 = G__32024;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = function(state_29618){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1.call(this,state_29618);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__;
})()
;})(__31982,switch__28353__auto__,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
})();
var state__29290__auto__ = (function (){var statearr_29630 = f__29289__auto__();
(statearr_29630[(6)] = c__29288__auto___32002);

return statearr_29630;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
});})(__31982,c__29288__auto___32002,G__29576_31983,G__29576_31984__$1,n__5593__auto___31981,jobs,results,process__$1,async))
);


break;
default:
throw (new Error(["No matching clause: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__29576_31984__$1)].join('')));

}

var G__32025 = (__31982 + (1));
__31982 = G__32025;
continue;
} else {
}
break;
}

var c__29288__auto___32026 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29658){
var state_val_29659 = (state_29658[(1)]);
if((state_val_29659 === (7))){
var inst_29654 = (state_29658[(2)]);
var state_29658__$1 = state_29658;
var statearr_29662_32027 = state_29658__$1;
(statearr_29662_32027[(2)] = inst_29654);

(statearr_29662_32027[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29659 === (1))){
var state_29658__$1 = state_29658;
var statearr_29663_32028 = state_29658__$1;
(statearr_29663_32028[(2)] = null);

(statearr_29663_32028[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29659 === (4))){
var inst_29639 = (state_29658[(7)]);
var inst_29639__$1 = (state_29658[(2)]);
var inst_29640 = (inst_29639__$1 == null);
var state_29658__$1 = (function (){var statearr_29668 = state_29658;
(statearr_29668[(7)] = inst_29639__$1);

return statearr_29668;
})();
if(cljs.core.truth_(inst_29640)){
var statearr_29669_32029 = state_29658__$1;
(statearr_29669_32029[(1)] = (5));

} else {
var statearr_29670_32030 = state_29658__$1;
(statearr_29670_32030[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29659 === (6))){
var inst_29639 = (state_29658[(7)]);
var inst_29644 = (state_29658[(8)]);
var inst_29644__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_29645 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_29646 = [inst_29639,inst_29644__$1];
var inst_29647 = (new cljs.core.PersistentVector(null,2,(5),inst_29645,inst_29646,null));
var state_29658__$1 = (function (){var statearr_29671 = state_29658;
(statearr_29671[(8)] = inst_29644__$1);

return statearr_29671;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29658__$1,(8),jobs,inst_29647);
} else {
if((state_val_29659 === (3))){
var inst_29656 = (state_29658[(2)]);
var state_29658__$1 = state_29658;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29658__$1,inst_29656);
} else {
if((state_val_29659 === (2))){
var state_29658__$1 = state_29658;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29658__$1,(4),from);
} else {
if((state_val_29659 === (9))){
var inst_29651 = (state_29658[(2)]);
var state_29658__$1 = (function (){var statearr_29673 = state_29658;
(statearr_29673[(9)] = inst_29651);

return statearr_29673;
})();
var statearr_29674_32031 = state_29658__$1;
(statearr_29674_32031[(2)] = null);

(statearr_29674_32031[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29659 === (5))){
var inst_29642 = cljs.core.async.close_BANG_(jobs);
var state_29658__$1 = state_29658;
var statearr_29675_32032 = state_29658__$1;
(statearr_29675_32032[(2)] = inst_29642);

(statearr_29675_32032[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29659 === (8))){
var inst_29644 = (state_29658[(8)]);
var inst_29649 = (state_29658[(2)]);
var state_29658__$1 = (function (){var statearr_29676 = state_29658;
(statearr_29676[(10)] = inst_29649);

return statearr_29676;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29658__$1,(9),results,inst_29644);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_29677 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_29677[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__);

(statearr_29677[(1)] = (1));

return statearr_29677;
});
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1 = (function (state_29658){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29658);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29678){var ex__28357__auto__ = e29678;
var statearr_29680_32037 = state_29658;
(statearr_29680_32037[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29658[(4)]))){
var statearr_29681_32038 = state_29658;
(statearr_29681_32038[(1)] = cljs.core.first((state_29658[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32039 = state_29658;
state_29658 = G__32039;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = function(state_29658){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1.call(this,state_29658);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29682 = f__29289__auto__();
(statearr_29682[(6)] = c__29288__auto___32026);

return statearr_29682;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


var c__29288__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29720){
var state_val_29722 = (state_29720[(1)]);
if((state_val_29722 === (7))){
var inst_29716 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
var statearr_29723_32040 = state_29720__$1;
(statearr_29723_32040[(2)] = inst_29716);

(statearr_29723_32040[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (20))){
var state_29720__$1 = state_29720;
var statearr_29724_32041 = state_29720__$1;
(statearr_29724_32041[(2)] = null);

(statearr_29724_32041[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (1))){
var state_29720__$1 = state_29720;
var statearr_29725_32042 = state_29720__$1;
(statearr_29725_32042[(2)] = null);

(statearr_29725_32042[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (4))){
var inst_29685 = (state_29720[(7)]);
var inst_29685__$1 = (state_29720[(2)]);
var inst_29686 = (inst_29685__$1 == null);
var state_29720__$1 = (function (){var statearr_29726 = state_29720;
(statearr_29726[(7)] = inst_29685__$1);

return statearr_29726;
})();
if(cljs.core.truth_(inst_29686)){
var statearr_29727_32044 = state_29720__$1;
(statearr_29727_32044[(1)] = (5));

} else {
var statearr_29728_32045 = state_29720__$1;
(statearr_29728_32045[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (15))){
var inst_29698 = (state_29720[(8)]);
var state_29720__$1 = state_29720;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29720__$1,(18),to,inst_29698);
} else {
if((state_val_29722 === (21))){
var inst_29711 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
var statearr_29730_32046 = state_29720__$1;
(statearr_29730_32046[(2)] = inst_29711);

(statearr_29730_32046[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (13))){
var inst_29713 = (state_29720[(2)]);
var state_29720__$1 = (function (){var statearr_29731 = state_29720;
(statearr_29731[(9)] = inst_29713);

return statearr_29731;
})();
var statearr_29732_32047 = state_29720__$1;
(statearr_29732_32047[(2)] = null);

(statearr_29732_32047[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (6))){
var inst_29685 = (state_29720[(7)]);
var state_29720__$1 = state_29720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29720__$1,(11),inst_29685);
} else {
if((state_val_29722 === (17))){
var inst_29706 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
if(cljs.core.truth_(inst_29706)){
var statearr_29733_32051 = state_29720__$1;
(statearr_29733_32051[(1)] = (19));

} else {
var statearr_29734_32052 = state_29720__$1;
(statearr_29734_32052[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (3))){
var inst_29718 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29720__$1,inst_29718);
} else {
if((state_val_29722 === (12))){
var inst_29695 = (state_29720[(10)]);
var state_29720__$1 = state_29720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29720__$1,(14),inst_29695);
} else {
if((state_val_29722 === (2))){
var state_29720__$1 = state_29720;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29720__$1,(4),results);
} else {
if((state_val_29722 === (19))){
var state_29720__$1 = state_29720;
var statearr_29737_32053 = state_29720__$1;
(statearr_29737_32053[(2)] = null);

(statearr_29737_32053[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (11))){
var inst_29695 = (state_29720[(2)]);
var state_29720__$1 = (function (){var statearr_29741 = state_29720;
(statearr_29741[(10)] = inst_29695);

return statearr_29741;
})();
var statearr_29742_32060 = state_29720__$1;
(statearr_29742_32060[(2)] = null);

(statearr_29742_32060[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (9))){
var state_29720__$1 = state_29720;
var statearr_29743_32061 = state_29720__$1;
(statearr_29743_32061[(2)] = null);

(statearr_29743_32061[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (5))){
var state_29720__$1 = state_29720;
if(cljs.core.truth_(close_QMARK_)){
var statearr_29744_32062 = state_29720__$1;
(statearr_29744_32062[(1)] = (8));

} else {
var statearr_29745_32063 = state_29720__$1;
(statearr_29745_32063[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (14))){
var inst_29698 = (state_29720[(8)]);
var inst_29700 = (state_29720[(11)]);
var inst_29698__$1 = (state_29720[(2)]);
var inst_29699 = (inst_29698__$1 == null);
var inst_29700__$1 = cljs.core.not(inst_29699);
var state_29720__$1 = (function (){var statearr_29746 = state_29720;
(statearr_29746[(8)] = inst_29698__$1);

(statearr_29746[(11)] = inst_29700__$1);

return statearr_29746;
})();
if(inst_29700__$1){
var statearr_29747_32064 = state_29720__$1;
(statearr_29747_32064[(1)] = (15));

} else {
var statearr_29748_32065 = state_29720__$1;
(statearr_29748_32065[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (16))){
var inst_29700 = (state_29720[(11)]);
var state_29720__$1 = state_29720;
var statearr_29750_32066 = state_29720__$1;
(statearr_29750_32066[(2)] = inst_29700);

(statearr_29750_32066[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (10))){
var inst_29692 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
var statearr_29751_32070 = state_29720__$1;
(statearr_29751_32070[(2)] = inst_29692);

(statearr_29751_32070[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (18))){
var inst_29703 = (state_29720[(2)]);
var state_29720__$1 = state_29720;
var statearr_29752_32074 = state_29720__$1;
(statearr_29752_32074[(2)] = inst_29703);

(statearr_29752_32074[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29722 === (8))){
var inst_29689 = cljs.core.async.close_BANG_(to);
var state_29720__$1 = state_29720;
var statearr_29753_32075 = state_29720__$1;
(statearr_29753_32075[(2)] = inst_29689);

(statearr_29753_32075[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_29754 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_29754[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__);

(statearr_29754[(1)] = (1));

return statearr_29754;
});
var cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1 = (function (state_29720){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29720);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29755){var ex__28357__auto__ = e29755;
var statearr_29757_32079 = state_29720;
(statearr_29757_32079[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29720[(4)]))){
var statearr_29758_32080 = state_29720;
(statearr_29758_32080[(1)] = cljs.core.first((state_29720[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32081 = state_29720;
state_29720 = G__32081;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__ = function(state_29720){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1.call(this,state_29720);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29759 = f__29289__auto__();
(statearr_29759[(6)] = c__29288__auto__);

return statearr_29759;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

return c__29288__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__29762 = arguments.length;
switch (G__29762) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__29770 = arguments.length;
switch (G__29770) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__29775 = arguments.length;
switch (G__29775) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__29288__auto___32091 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29806){
var state_val_29807 = (state_29806[(1)]);
if((state_val_29807 === (7))){
var inst_29802 = (state_29806[(2)]);
var state_29806__$1 = state_29806;
var statearr_29808_32093 = state_29806__$1;
(statearr_29808_32093[(2)] = inst_29802);

(statearr_29808_32093[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (1))){
var state_29806__$1 = state_29806;
var statearr_29809_32097 = state_29806__$1;
(statearr_29809_32097[(2)] = null);

(statearr_29809_32097[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (4))){
var inst_29783 = (state_29806[(7)]);
var inst_29783__$1 = (state_29806[(2)]);
var inst_29784 = (inst_29783__$1 == null);
var state_29806__$1 = (function (){var statearr_29810 = state_29806;
(statearr_29810[(7)] = inst_29783__$1);

return statearr_29810;
})();
if(cljs.core.truth_(inst_29784)){
var statearr_29812_32098 = state_29806__$1;
(statearr_29812_32098[(1)] = (5));

} else {
var statearr_29813_32099 = state_29806__$1;
(statearr_29813_32099[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (13))){
var state_29806__$1 = state_29806;
var statearr_29814_32100 = state_29806__$1;
(statearr_29814_32100[(2)] = null);

(statearr_29814_32100[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (6))){
var inst_29783 = (state_29806[(7)]);
var inst_29789 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_29783) : p.call(null,inst_29783));
var state_29806__$1 = state_29806;
if(cljs.core.truth_(inst_29789)){
var statearr_29815_32101 = state_29806__$1;
(statearr_29815_32101[(1)] = (9));

} else {
var statearr_29816_32102 = state_29806__$1;
(statearr_29816_32102[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (3))){
var inst_29804 = (state_29806[(2)]);
var state_29806__$1 = state_29806;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29806__$1,inst_29804);
} else {
if((state_val_29807 === (12))){
var state_29806__$1 = state_29806;
var statearr_29817_32103 = state_29806__$1;
(statearr_29817_32103[(2)] = null);

(statearr_29817_32103[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (2))){
var state_29806__$1 = state_29806;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29806__$1,(4),ch);
} else {
if((state_val_29807 === (11))){
var inst_29783 = (state_29806[(7)]);
var inst_29793 = (state_29806[(2)]);
var state_29806__$1 = state_29806;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29806__$1,(8),inst_29793,inst_29783);
} else {
if((state_val_29807 === (9))){
var state_29806__$1 = state_29806;
var statearr_29818_32104 = state_29806__$1;
(statearr_29818_32104[(2)] = tc);

(statearr_29818_32104[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (5))){
var inst_29786 = cljs.core.async.close_BANG_(tc);
var inst_29787 = cljs.core.async.close_BANG_(fc);
var state_29806__$1 = (function (){var statearr_29819 = state_29806;
(statearr_29819[(8)] = inst_29786);

return statearr_29819;
})();
var statearr_29820_32105 = state_29806__$1;
(statearr_29820_32105[(2)] = inst_29787);

(statearr_29820_32105[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (14))){
var inst_29800 = (state_29806[(2)]);
var state_29806__$1 = state_29806;
var statearr_29822_32106 = state_29806__$1;
(statearr_29822_32106[(2)] = inst_29800);

(statearr_29822_32106[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (10))){
var state_29806__$1 = state_29806;
var statearr_29823_32107 = state_29806__$1;
(statearr_29823_32107[(2)] = fc);

(statearr_29823_32107[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29807 === (8))){
var inst_29795 = (state_29806[(2)]);
var state_29806__$1 = state_29806;
if(cljs.core.truth_(inst_29795)){
var statearr_29824_32108 = state_29806__$1;
(statearr_29824_32108[(1)] = (12));

} else {
var statearr_29825_32109 = state_29806__$1;
(statearr_29825_32109[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_29827 = [null,null,null,null,null,null,null,null,null];
(statearr_29827[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_29827[(1)] = (1));

return statearr_29827;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_29806){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29806);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29832){var ex__28357__auto__ = e29832;
var statearr_29833_32110 = state_29806;
(statearr_29833_32110[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29806[(4)]))){
var statearr_29834_32111 = state_29806;
(statearr_29834_32111[(1)] = cljs.core.first((state_29806[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32116 = state_29806;
state_29806 = G__32116;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_29806){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_29806);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29835 = f__29289__auto__();
(statearr_29835[(6)] = c__29288__auto___32091);

return statearr_29835;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__29288__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29859){
var state_val_29860 = (state_29859[(1)]);
if((state_val_29860 === (7))){
var inst_29855 = (state_29859[(2)]);
var state_29859__$1 = state_29859;
var statearr_29862_32121 = state_29859__$1;
(statearr_29862_32121[(2)] = inst_29855);

(statearr_29862_32121[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (1))){
var inst_29838 = init;
var inst_29839 = inst_29838;
var state_29859__$1 = (function (){var statearr_29865 = state_29859;
(statearr_29865[(7)] = inst_29839);

return statearr_29865;
})();
var statearr_29866_32122 = state_29859__$1;
(statearr_29866_32122[(2)] = null);

(statearr_29866_32122[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (4))){
var inst_29842 = (state_29859[(8)]);
var inst_29842__$1 = (state_29859[(2)]);
var inst_29843 = (inst_29842__$1 == null);
var state_29859__$1 = (function (){var statearr_29867 = state_29859;
(statearr_29867[(8)] = inst_29842__$1);

return statearr_29867;
})();
if(cljs.core.truth_(inst_29843)){
var statearr_29868_32125 = state_29859__$1;
(statearr_29868_32125[(1)] = (5));

} else {
var statearr_29869_32126 = state_29859__$1;
(statearr_29869_32126[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (6))){
var inst_29839 = (state_29859[(7)]);
var inst_29842 = (state_29859[(8)]);
var inst_29846 = (state_29859[(9)]);
var inst_29846__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_29839,inst_29842) : f.call(null,inst_29839,inst_29842));
var inst_29847 = cljs.core.reduced_QMARK_(inst_29846__$1);
var state_29859__$1 = (function (){var statearr_29874 = state_29859;
(statearr_29874[(9)] = inst_29846__$1);

return statearr_29874;
})();
if(inst_29847){
var statearr_29875_32128 = state_29859__$1;
(statearr_29875_32128[(1)] = (8));

} else {
var statearr_29877_32130 = state_29859__$1;
(statearr_29877_32130[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (3))){
var inst_29857 = (state_29859[(2)]);
var state_29859__$1 = state_29859;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29859__$1,inst_29857);
} else {
if((state_val_29860 === (2))){
var state_29859__$1 = state_29859;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29859__$1,(4),ch);
} else {
if((state_val_29860 === (9))){
var inst_29846 = (state_29859[(9)]);
var inst_29839 = inst_29846;
var state_29859__$1 = (function (){var statearr_29878 = state_29859;
(statearr_29878[(7)] = inst_29839);

return statearr_29878;
})();
var statearr_29879_32133 = state_29859__$1;
(statearr_29879_32133[(2)] = null);

(statearr_29879_32133[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (5))){
var inst_29839 = (state_29859[(7)]);
var state_29859__$1 = state_29859;
var statearr_29880_32134 = state_29859__$1;
(statearr_29880_32134[(2)] = inst_29839);

(statearr_29880_32134[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (10))){
var inst_29853 = (state_29859[(2)]);
var state_29859__$1 = state_29859;
var statearr_29881_32135 = state_29859__$1;
(statearr_29881_32135[(2)] = inst_29853);

(statearr_29881_32135[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29860 === (8))){
var inst_29846 = (state_29859[(9)]);
var inst_29849 = cljs.core.deref(inst_29846);
var state_29859__$1 = state_29859;
var statearr_29882_32136 = state_29859__$1;
(statearr_29882_32136[(2)] = inst_29849);

(statearr_29882_32136[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__28354__auto__ = null;
var cljs$core$async$reduce_$_state_machine__28354__auto____0 = (function (){
var statearr_29884 = [null,null,null,null,null,null,null,null,null,null];
(statearr_29884[(0)] = cljs$core$async$reduce_$_state_machine__28354__auto__);

(statearr_29884[(1)] = (1));

return statearr_29884;
});
var cljs$core$async$reduce_$_state_machine__28354__auto____1 = (function (state_29859){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29859);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29885){var ex__28357__auto__ = e29885;
var statearr_29886_32138 = state_29859;
(statearr_29886_32138[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29859[(4)]))){
var statearr_29887_32139 = state_29859;
(statearr_29887_32139[(1)] = cljs.core.first((state_29859[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32140 = state_29859;
state_29859 = G__32140;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__28354__auto__ = function(state_29859){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__28354__auto____1.call(this,state_29859);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__28354__auto____0;
cljs$core$async$reduce_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__28354__auto____1;
return cljs$core$async$reduce_$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29892 = f__29289__auto__();
(statearr_29892[(6)] = c__29288__auto__);

return statearr_29892;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

return c__29288__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__29288__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29898){
var state_val_29899 = (state_29898[(1)]);
if((state_val_29899 === (1))){
var inst_29893 = cljs.core.async.reduce(f__$1,init,ch);
var state_29898__$1 = state_29898;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_29898__$1,(2),inst_29893);
} else {
if((state_val_29899 === (2))){
var inst_29895 = (state_29898[(2)]);
var inst_29896 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_29895) : f__$1.call(null,inst_29895));
var state_29898__$1 = state_29898;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29898__$1,inst_29896);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__28354__auto__ = null;
var cljs$core$async$transduce_$_state_machine__28354__auto____0 = (function (){
var statearr_29902 = [null,null,null,null,null,null,null];
(statearr_29902[(0)] = cljs$core$async$transduce_$_state_machine__28354__auto__);

(statearr_29902[(1)] = (1));

return statearr_29902;
});
var cljs$core$async$transduce_$_state_machine__28354__auto____1 = (function (state_29898){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29898);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29903){var ex__28357__auto__ = e29903;
var statearr_29904_32150 = state_29898;
(statearr_29904_32150[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29898[(4)]))){
var statearr_29905_32151 = state_29898;
(statearr_29905_32151[(1)] = cljs.core.first((state_29898[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32152 = state_29898;
state_29898 = G__32152;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__28354__auto__ = function(state_29898){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__28354__auto____1.call(this,state_29898);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__28354__auto____0;
cljs$core$async$transduce_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__28354__auto____1;
return cljs$core$async$transduce_$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29906 = f__29289__auto__();
(statearr_29906[(6)] = c__29288__auto__);

return statearr_29906;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

return c__29288__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__29908 = arguments.length;
switch (G__29908) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__29288__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_29937){
var state_val_29938 = (state_29937[(1)]);
if((state_val_29938 === (7))){
var inst_29919 = (state_29937[(2)]);
var state_29937__$1 = state_29937;
var statearr_29939_32157 = state_29937__$1;
(statearr_29939_32157[(2)] = inst_29919);

(statearr_29939_32157[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (1))){
var inst_29910 = cljs.core.seq(coll);
var inst_29911 = inst_29910;
var state_29937__$1 = (function (){var statearr_29940 = state_29937;
(statearr_29940[(7)] = inst_29911);

return statearr_29940;
})();
var statearr_29941_32158 = state_29937__$1;
(statearr_29941_32158[(2)] = null);

(statearr_29941_32158[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (4))){
var inst_29911 = (state_29937[(7)]);
var inst_29917 = cljs.core.first(inst_29911);
var state_29937__$1 = state_29937;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_29937__$1,(7),ch,inst_29917);
} else {
if((state_val_29938 === (13))){
var inst_29931 = (state_29937[(2)]);
var state_29937__$1 = state_29937;
var statearr_29945_32159 = state_29937__$1;
(statearr_29945_32159[(2)] = inst_29931);

(statearr_29945_32159[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (6))){
var inst_29922 = (state_29937[(2)]);
var state_29937__$1 = state_29937;
if(cljs.core.truth_(inst_29922)){
var statearr_29949_32160 = state_29937__$1;
(statearr_29949_32160[(1)] = (8));

} else {
var statearr_29950_32161 = state_29937__$1;
(statearr_29950_32161[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (3))){
var inst_29935 = (state_29937[(2)]);
var state_29937__$1 = state_29937;
return cljs.core.async.impl.ioc_helpers.return_chan(state_29937__$1,inst_29935);
} else {
if((state_val_29938 === (12))){
var state_29937__$1 = state_29937;
var statearr_29955_32162 = state_29937__$1;
(statearr_29955_32162[(2)] = null);

(statearr_29955_32162[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (2))){
var inst_29911 = (state_29937[(7)]);
var state_29937__$1 = state_29937;
if(cljs.core.truth_(inst_29911)){
var statearr_29956_32166 = state_29937__$1;
(statearr_29956_32166[(1)] = (4));

} else {
var statearr_29957_32167 = state_29937__$1;
(statearr_29957_32167[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (11))){
var inst_29928 = cljs.core.async.close_BANG_(ch);
var state_29937__$1 = state_29937;
var statearr_29958_32168 = state_29937__$1;
(statearr_29958_32168[(2)] = inst_29928);

(statearr_29958_32168[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (9))){
var state_29937__$1 = state_29937;
if(cljs.core.truth_(close_QMARK_)){
var statearr_29959_32169 = state_29937__$1;
(statearr_29959_32169[(1)] = (11));

} else {
var statearr_29960_32170 = state_29937__$1;
(statearr_29960_32170[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (5))){
var inst_29911 = (state_29937[(7)]);
var state_29937__$1 = state_29937;
var statearr_29962_32171 = state_29937__$1;
(statearr_29962_32171[(2)] = inst_29911);

(statearr_29962_32171[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (10))){
var inst_29933 = (state_29937[(2)]);
var state_29937__$1 = state_29937;
var statearr_29969_32172 = state_29937__$1;
(statearr_29969_32172[(2)] = inst_29933);

(statearr_29969_32172[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_29938 === (8))){
var inst_29911 = (state_29937[(7)]);
var inst_29924 = cljs.core.next(inst_29911);
var inst_29911__$1 = inst_29924;
var state_29937__$1 = (function (){var statearr_29971 = state_29937;
(statearr_29971[(7)] = inst_29911__$1);

return statearr_29971;
})();
var statearr_29972_32173 = state_29937__$1;
(statearr_29972_32173[(2)] = null);

(statearr_29972_32173[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_29975 = [null,null,null,null,null,null,null,null];
(statearr_29975[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_29975[(1)] = (1));

return statearr_29975;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_29937){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_29937);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e29979){var ex__28357__auto__ = e29979;
var statearr_29980_32177 = state_29937;
(statearr_29980_32177[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_29937[(4)]))){
var statearr_29981_32178 = state_29937;
(statearr_29981_32178[(1)] = cljs.core.first((state_29937[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32179 = state_29937;
state_29937 = G__32179;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_29937){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_29937);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_29984 = f__29289__auto__();
(statearr_29984[(6)] = c__29288__auto__);

return statearr_29984;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

return c__29288__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__29997 = arguments.length;
switch (G__29997) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_32188 = (function (_){
var x__5350__auto__ = (((_ == null))?null:_);
var m__5351__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5351__auto__.call(null,_));
} else {
var m__5349__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5349__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_32188(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_32193 = (function (m,ch,close_QMARK_){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5351__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5349__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_32193(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_32198 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_32198(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_32199 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_32199(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async30062 = (function (ch,cs,meta30063){
this.ch = ch;
this.cs = cs;
this.meta30063 = meta30063;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_30064,meta30063__$1){
var self__ = this;
var _30064__$1 = this;
return (new cljs.core.async.t_cljs$core$async30062(self__.ch,self__.cs,meta30063__$1));
}));

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_30064){
var self__ = this;
var _30064__$1 = this;
return self__.meta30063;
}));

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async30062.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async30062.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta30063","meta30063",-701195794,null)], null);
}));

(cljs.core.async.t_cljs$core$async30062.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async30062.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async30062");

(cljs.core.async.t_cljs$core$async30062.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async30062");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async30062.
 */
cljs.core.async.__GT_t_cljs$core$async30062 = (function cljs$core$async$__GT_t_cljs$core$async30062(ch,cs,meta30063){
return (new cljs.core.async.t_cljs$core$async30062(ch,cs,meta30063));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async30062(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__29288__auto___32231 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_30258){
var state_val_30259 = (state_30258[(1)]);
if((state_val_30259 === (7))){
var inst_30253 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30263_32237 = state_30258__$1;
(statearr_30263_32237[(2)] = inst_30253);

(statearr_30263_32237[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (20))){
var inst_30144 = (state_30258[(7)]);
var inst_30158 = cljs.core.first(inst_30144);
var inst_30159 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30158,(0),null);
var inst_30160 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30158,(1),null);
var state_30258__$1 = (function (){var statearr_30265 = state_30258;
(statearr_30265[(8)] = inst_30159);

return statearr_30265;
})();
if(cljs.core.truth_(inst_30160)){
var statearr_30266_32238 = state_30258__$1;
(statearr_30266_32238[(1)] = (22));

} else {
var statearr_30268_32239 = state_30258__$1;
(statearr_30268_32239[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (27))){
var inst_30197 = (state_30258[(9)]);
var inst_30203 = (state_30258[(10)]);
var inst_30109 = (state_30258[(11)]);
var inst_30195 = (state_30258[(12)]);
var inst_30203__$1 = cljs.core._nth(inst_30195,inst_30197);
var inst_30205 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_30203__$1,inst_30109,done);
var state_30258__$1 = (function (){var statearr_30273 = state_30258;
(statearr_30273[(10)] = inst_30203__$1);

return statearr_30273;
})();
if(cljs.core.truth_(inst_30205)){
var statearr_30276_32240 = state_30258__$1;
(statearr_30276_32240[(1)] = (30));

} else {
var statearr_30278_32241 = state_30258__$1;
(statearr_30278_32241[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (1))){
var state_30258__$1 = state_30258;
var statearr_30280_32242 = state_30258__$1;
(statearr_30280_32242[(2)] = null);

(statearr_30280_32242[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (24))){
var inst_30144 = (state_30258[(7)]);
var inst_30167 = (state_30258[(2)]);
var inst_30172 = cljs.core.next(inst_30144);
var inst_30119 = inst_30172;
var inst_30120 = null;
var inst_30121 = (0);
var inst_30122 = (0);
var state_30258__$1 = (function (){var statearr_30284 = state_30258;
(statearr_30284[(13)] = inst_30121);

(statearr_30284[(14)] = inst_30122);

(statearr_30284[(15)] = inst_30119);

(statearr_30284[(16)] = inst_30120);

(statearr_30284[(17)] = inst_30167);

return statearr_30284;
})();
var statearr_30288_32243 = state_30258__$1;
(statearr_30288_32243[(2)] = null);

(statearr_30288_32243[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (39))){
var state_30258__$1 = state_30258;
var statearr_30300_32245 = state_30258__$1;
(statearr_30300_32245[(2)] = null);

(statearr_30300_32245[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (4))){
var inst_30109 = (state_30258[(11)]);
var inst_30109__$1 = (state_30258[(2)]);
var inst_30110 = (inst_30109__$1 == null);
var state_30258__$1 = (function (){var statearr_30302 = state_30258;
(statearr_30302[(11)] = inst_30109__$1);

return statearr_30302;
})();
if(cljs.core.truth_(inst_30110)){
var statearr_30304_32252 = state_30258__$1;
(statearr_30304_32252[(1)] = (5));

} else {
var statearr_30308_32253 = state_30258__$1;
(statearr_30308_32253[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (15))){
var inst_30121 = (state_30258[(13)]);
var inst_30122 = (state_30258[(14)]);
var inst_30119 = (state_30258[(15)]);
var inst_30120 = (state_30258[(16)]);
var inst_30140 = (state_30258[(2)]);
var inst_30141 = (inst_30122 + (1));
var tmp30293 = inst_30121;
var tmp30294 = inst_30119;
var tmp30295 = inst_30120;
var inst_30119__$1 = tmp30294;
var inst_30120__$1 = tmp30295;
var inst_30121__$1 = tmp30293;
var inst_30122__$1 = inst_30141;
var state_30258__$1 = (function (){var statearr_30311 = state_30258;
(statearr_30311[(13)] = inst_30121__$1);

(statearr_30311[(14)] = inst_30122__$1);

(statearr_30311[(15)] = inst_30119__$1);

(statearr_30311[(16)] = inst_30120__$1);

(statearr_30311[(18)] = inst_30140);

return statearr_30311;
})();
var statearr_30314_32256 = state_30258__$1;
(statearr_30314_32256[(2)] = null);

(statearr_30314_32256[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (21))){
var inst_30175 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30319_32260 = state_30258__$1;
(statearr_30319_32260[(2)] = inst_30175);

(statearr_30319_32260[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (31))){
var inst_30203 = (state_30258[(10)]);
var inst_30208 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_30203);
var state_30258__$1 = state_30258;
var statearr_30322_32261 = state_30258__$1;
(statearr_30322_32261[(2)] = inst_30208);

(statearr_30322_32261[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (32))){
var inst_30197 = (state_30258[(9)]);
var inst_30194 = (state_30258[(19)]);
var inst_30196 = (state_30258[(20)]);
var inst_30195 = (state_30258[(12)]);
var inst_30210 = (state_30258[(2)]);
var inst_30211 = (inst_30197 + (1));
var tmp30316 = inst_30194;
var tmp30317 = inst_30196;
var tmp30318 = inst_30195;
var inst_30194__$1 = tmp30316;
var inst_30195__$1 = tmp30318;
var inst_30196__$1 = tmp30317;
var inst_30197__$1 = inst_30211;
var state_30258__$1 = (function (){var statearr_30326 = state_30258;
(statearr_30326[(9)] = inst_30197__$1);

(statearr_30326[(19)] = inst_30194__$1);

(statearr_30326[(21)] = inst_30210);

(statearr_30326[(20)] = inst_30196__$1);

(statearr_30326[(12)] = inst_30195__$1);

return statearr_30326;
})();
var statearr_30333_32262 = state_30258__$1;
(statearr_30333_32262[(2)] = null);

(statearr_30333_32262[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (40))){
var inst_30225 = (state_30258[(22)]);
var inst_30230 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_30225);
var state_30258__$1 = state_30258;
var statearr_30337_32263 = state_30258__$1;
(statearr_30337_32263[(2)] = inst_30230);

(statearr_30337_32263[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (33))){
var inst_30214 = (state_30258[(23)]);
var inst_30216 = cljs.core.chunked_seq_QMARK_(inst_30214);
var state_30258__$1 = state_30258;
if(inst_30216){
var statearr_30339_32265 = state_30258__$1;
(statearr_30339_32265[(1)] = (36));

} else {
var statearr_30340_32266 = state_30258__$1;
(statearr_30340_32266[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (13))){
var inst_30133 = (state_30258[(24)]);
var inst_30137 = cljs.core.async.close_BANG_(inst_30133);
var state_30258__$1 = state_30258;
var statearr_30342_32267 = state_30258__$1;
(statearr_30342_32267[(2)] = inst_30137);

(statearr_30342_32267[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (22))){
var inst_30159 = (state_30258[(8)]);
var inst_30164 = cljs.core.async.close_BANG_(inst_30159);
var state_30258__$1 = state_30258;
var statearr_30346_32268 = state_30258__$1;
(statearr_30346_32268[(2)] = inst_30164);

(statearr_30346_32268[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (36))){
var inst_30214 = (state_30258[(23)]);
var inst_30218 = cljs.core.chunk_first(inst_30214);
var inst_30219 = cljs.core.chunk_rest(inst_30214);
var inst_30222 = cljs.core.count(inst_30218);
var inst_30194 = inst_30219;
var inst_30195 = inst_30218;
var inst_30196 = inst_30222;
var inst_30197 = (0);
var state_30258__$1 = (function (){var statearr_30348 = state_30258;
(statearr_30348[(9)] = inst_30197);

(statearr_30348[(19)] = inst_30194);

(statearr_30348[(20)] = inst_30196);

(statearr_30348[(12)] = inst_30195);

return statearr_30348;
})();
var statearr_30352_32269 = state_30258__$1;
(statearr_30352_32269[(2)] = null);

(statearr_30352_32269[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (41))){
var inst_30214 = (state_30258[(23)]);
var inst_30232 = (state_30258[(2)]);
var inst_30233 = cljs.core.next(inst_30214);
var inst_30194 = inst_30233;
var inst_30195 = null;
var inst_30196 = (0);
var inst_30197 = (0);
var state_30258__$1 = (function (){var statearr_30353 = state_30258;
(statearr_30353[(9)] = inst_30197);

(statearr_30353[(25)] = inst_30232);

(statearr_30353[(19)] = inst_30194);

(statearr_30353[(20)] = inst_30196);

(statearr_30353[(12)] = inst_30195);

return statearr_30353;
})();
var statearr_30357_32270 = state_30258__$1;
(statearr_30357_32270[(2)] = null);

(statearr_30357_32270[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (43))){
var state_30258__$1 = state_30258;
var statearr_30362_32271 = state_30258__$1;
(statearr_30362_32271[(2)] = null);

(statearr_30362_32271[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (29))){
var inst_30241 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30363_32272 = state_30258__$1;
(statearr_30363_32272[(2)] = inst_30241);

(statearr_30363_32272[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (44))){
var inst_30250 = (state_30258[(2)]);
var state_30258__$1 = (function (){var statearr_30364 = state_30258;
(statearr_30364[(26)] = inst_30250);

return statearr_30364;
})();
var statearr_30365_32273 = state_30258__$1;
(statearr_30365_32273[(2)] = null);

(statearr_30365_32273[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (6))){
var inst_30185 = (state_30258[(27)]);
var inst_30184 = cljs.core.deref(cs);
var inst_30185__$1 = cljs.core.keys(inst_30184);
var inst_30186 = cljs.core.count(inst_30185__$1);
var inst_30187 = cljs.core.reset_BANG_(dctr,inst_30186);
var inst_30193 = cljs.core.seq(inst_30185__$1);
var inst_30194 = inst_30193;
var inst_30195 = null;
var inst_30196 = (0);
var inst_30197 = (0);
var state_30258__$1 = (function (){var statearr_30366 = state_30258;
(statearr_30366[(9)] = inst_30197);

(statearr_30366[(28)] = inst_30187);

(statearr_30366[(19)] = inst_30194);

(statearr_30366[(20)] = inst_30196);

(statearr_30366[(12)] = inst_30195);

(statearr_30366[(27)] = inst_30185__$1);

return statearr_30366;
})();
var statearr_30367_32277 = state_30258__$1;
(statearr_30367_32277[(2)] = null);

(statearr_30367_32277[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (28))){
var inst_30214 = (state_30258[(23)]);
var inst_30194 = (state_30258[(19)]);
var inst_30214__$1 = cljs.core.seq(inst_30194);
var state_30258__$1 = (function (){var statearr_30369 = state_30258;
(statearr_30369[(23)] = inst_30214__$1);

return statearr_30369;
})();
if(inst_30214__$1){
var statearr_30371_32278 = state_30258__$1;
(statearr_30371_32278[(1)] = (33));

} else {
var statearr_30372_32280 = state_30258__$1;
(statearr_30372_32280[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (25))){
var inst_30197 = (state_30258[(9)]);
var inst_30196 = (state_30258[(20)]);
var inst_30200 = (inst_30197 < inst_30196);
var inst_30201 = inst_30200;
var state_30258__$1 = state_30258;
if(cljs.core.truth_(inst_30201)){
var statearr_30373_32282 = state_30258__$1;
(statearr_30373_32282[(1)] = (27));

} else {
var statearr_30374_32283 = state_30258__$1;
(statearr_30374_32283[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (34))){
var state_30258__$1 = state_30258;
var statearr_30375_32284 = state_30258__$1;
(statearr_30375_32284[(2)] = null);

(statearr_30375_32284[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (17))){
var state_30258__$1 = state_30258;
var statearr_30380_32285 = state_30258__$1;
(statearr_30380_32285[(2)] = null);

(statearr_30380_32285[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (3))){
var inst_30255 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
return cljs.core.async.impl.ioc_helpers.return_chan(state_30258__$1,inst_30255);
} else {
if((state_val_30259 === (12))){
var inst_30180 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30381_32286 = state_30258__$1;
(statearr_30381_32286[(2)] = inst_30180);

(statearr_30381_32286[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (2))){
var state_30258__$1 = state_30258;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_30258__$1,(4),ch);
} else {
if((state_val_30259 === (23))){
var state_30258__$1 = state_30258;
var statearr_30386_32287 = state_30258__$1;
(statearr_30386_32287[(2)] = null);

(statearr_30386_32287[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (35))){
var inst_30239 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30388_32289 = state_30258__$1;
(statearr_30388_32289[(2)] = inst_30239);

(statearr_30388_32289[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (19))){
var inst_30144 = (state_30258[(7)]);
var inst_30150 = cljs.core.chunk_first(inst_30144);
var inst_30151 = cljs.core.chunk_rest(inst_30144);
var inst_30152 = cljs.core.count(inst_30150);
var inst_30119 = inst_30151;
var inst_30120 = inst_30150;
var inst_30121 = inst_30152;
var inst_30122 = (0);
var state_30258__$1 = (function (){var statearr_30389 = state_30258;
(statearr_30389[(13)] = inst_30121);

(statearr_30389[(14)] = inst_30122);

(statearr_30389[(15)] = inst_30119);

(statearr_30389[(16)] = inst_30120);

return statearr_30389;
})();
var statearr_30390_32294 = state_30258__$1;
(statearr_30390_32294[(2)] = null);

(statearr_30390_32294[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (11))){
var inst_30144 = (state_30258[(7)]);
var inst_30119 = (state_30258[(15)]);
var inst_30144__$1 = cljs.core.seq(inst_30119);
var state_30258__$1 = (function (){var statearr_30391 = state_30258;
(statearr_30391[(7)] = inst_30144__$1);

return statearr_30391;
})();
if(inst_30144__$1){
var statearr_30396_32295 = state_30258__$1;
(statearr_30396_32295[(1)] = (16));

} else {
var statearr_30397_32297 = state_30258__$1;
(statearr_30397_32297[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (9))){
var inst_30182 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30402_32301 = state_30258__$1;
(statearr_30402_32301[(2)] = inst_30182);

(statearr_30402_32301[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (5))){
var inst_30117 = cljs.core.deref(cs);
var inst_30118 = cljs.core.seq(inst_30117);
var inst_30119 = inst_30118;
var inst_30120 = null;
var inst_30121 = (0);
var inst_30122 = (0);
var state_30258__$1 = (function (){var statearr_30403 = state_30258;
(statearr_30403[(13)] = inst_30121);

(statearr_30403[(14)] = inst_30122);

(statearr_30403[(15)] = inst_30119);

(statearr_30403[(16)] = inst_30120);

return statearr_30403;
})();
var statearr_30404_32302 = state_30258__$1;
(statearr_30404_32302[(2)] = null);

(statearr_30404_32302[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (14))){
var state_30258__$1 = state_30258;
var statearr_30409_32303 = state_30258__$1;
(statearr_30409_32303[(2)] = null);

(statearr_30409_32303[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (45))){
var inst_30247 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30410_32304 = state_30258__$1;
(statearr_30410_32304[(2)] = inst_30247);

(statearr_30410_32304[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (26))){
var inst_30185 = (state_30258[(27)]);
var inst_30243 = (state_30258[(2)]);
var inst_30244 = cljs.core.seq(inst_30185);
var state_30258__$1 = (function (){var statearr_30411 = state_30258;
(statearr_30411[(29)] = inst_30243);

return statearr_30411;
})();
if(inst_30244){
var statearr_30415_32306 = state_30258__$1;
(statearr_30415_32306[(1)] = (42));

} else {
var statearr_30416_32307 = state_30258__$1;
(statearr_30416_32307[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (16))){
var inst_30144 = (state_30258[(7)]);
var inst_30148 = cljs.core.chunked_seq_QMARK_(inst_30144);
var state_30258__$1 = state_30258;
if(inst_30148){
var statearr_30418_32308 = state_30258__$1;
(statearr_30418_32308[(1)] = (19));

} else {
var statearr_30419_32309 = state_30258__$1;
(statearr_30419_32309[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (38))){
var inst_30236 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30420_32310 = state_30258__$1;
(statearr_30420_32310[(2)] = inst_30236);

(statearr_30420_32310[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (30))){
var state_30258__$1 = state_30258;
var statearr_30424_32312 = state_30258__$1;
(statearr_30424_32312[(2)] = null);

(statearr_30424_32312[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (10))){
var inst_30122 = (state_30258[(14)]);
var inst_30120 = (state_30258[(16)]);
var inst_30132 = cljs.core._nth(inst_30120,inst_30122);
var inst_30133 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30132,(0),null);
var inst_30135 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30132,(1),null);
var state_30258__$1 = (function (){var statearr_30426 = state_30258;
(statearr_30426[(24)] = inst_30133);

return statearr_30426;
})();
if(cljs.core.truth_(inst_30135)){
var statearr_30428_32316 = state_30258__$1;
(statearr_30428_32316[(1)] = (13));

} else {
var statearr_30429_32317 = state_30258__$1;
(statearr_30429_32317[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (18))){
var inst_30178 = (state_30258[(2)]);
var state_30258__$1 = state_30258;
var statearr_30431_32318 = state_30258__$1;
(statearr_30431_32318[(2)] = inst_30178);

(statearr_30431_32318[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (42))){
var state_30258__$1 = state_30258;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_30258__$1,(45),dchan);
} else {
if((state_val_30259 === (37))){
var inst_30214 = (state_30258[(23)]);
var inst_30225 = (state_30258[(22)]);
var inst_30109 = (state_30258[(11)]);
var inst_30225__$1 = cljs.core.first(inst_30214);
var inst_30227 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_30225__$1,inst_30109,done);
var state_30258__$1 = (function (){var statearr_30432 = state_30258;
(statearr_30432[(22)] = inst_30225__$1);

return statearr_30432;
})();
if(cljs.core.truth_(inst_30227)){
var statearr_30433_32319 = state_30258__$1;
(statearr_30433_32319[(1)] = (39));

} else {
var statearr_30434_32320 = state_30258__$1;
(statearr_30434_32320[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30259 === (8))){
var inst_30121 = (state_30258[(13)]);
var inst_30122 = (state_30258[(14)]);
var inst_30124 = (inst_30122 < inst_30121);
var inst_30125 = inst_30124;
var state_30258__$1 = state_30258;
if(cljs.core.truth_(inst_30125)){
var statearr_30439_32321 = state_30258__$1;
(statearr_30439_32321[(1)] = (10));

} else {
var statearr_30440_32322 = state_30258__$1;
(statearr_30440_32322[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__28354__auto__ = null;
var cljs$core$async$mult_$_state_machine__28354__auto____0 = (function (){
var statearr_30446 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_30446[(0)] = cljs$core$async$mult_$_state_machine__28354__auto__);

(statearr_30446[(1)] = (1));

return statearr_30446;
});
var cljs$core$async$mult_$_state_machine__28354__auto____1 = (function (state_30258){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_30258);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e30450){var ex__28357__auto__ = e30450;
var statearr_30451_32326 = state_30258;
(statearr_30451_32326[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_30258[(4)]))){
var statearr_30453_32327 = state_30258;
(statearr_30453_32327[(1)] = cljs.core.first((state_30258[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32328 = state_30258;
state_30258 = G__32328;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__28354__auto__ = function(state_30258){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__28354__auto____1.call(this,state_30258);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__28354__auto____0;
cljs$core$async$mult_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__28354__auto____1;
return cljs$core$async$mult_$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_30457 = f__29289__auto__();
(statearr_30457[(6)] = c__29288__auto___32231);

return statearr_30457;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__30465 = arguments.length;
switch (G__30465) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_32330 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_32330(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_32331 = (function (m,ch){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5351__auto__.call(null,m,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5349__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_32331(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_32333 = (function (m){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5351__auto__.call(null,m));
} else {
var m__5349__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5349__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_32333(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_32334 = (function (m,state_map){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5351__auto__.call(null,m,state_map));
} else {
var m__5349__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5349__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_32334(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_32335 = (function (m,mode){
var x__5350__auto__ = (((m == null))?null:m);
var m__5351__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5351__auto__.call(null,m,mode));
} else {
var m__5349__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5349__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_32335(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5732__auto__ = [];
var len__5726__auto___32336 = arguments.length;
var i__5727__auto___32337 = (0);
while(true){
if((i__5727__auto___32337 < len__5726__auto___32336)){
args__5732__auto__.push((arguments[i__5727__auto___32337]));

var G__32338 = (i__5727__auto___32337 + (1));
i__5727__auto___32337 = G__32338;
continue;
} else {
}
break;
}

var argseq__5733__auto__ = ((((3) < args__5732__auto__.length))?(new cljs.core.IndexedSeq(args__5732__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5733__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__30519){
var map__30520 = p__30519;
var map__30520__$1 = cljs.core.__destructure_map(map__30520);
var opts = map__30520__$1;
var statearr_30521_32342 = state;
(statearr_30521_32342[(1)] = cont_block);


var temp__5804__auto__ = cljs.core.async.do_alts((function (val){
var statearr_30522_32343 = state;
(statearr_30522_32343[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5804__auto__)){
var cb = temp__5804__auto__;
var statearr_30523_32344 = state;
(statearr_30523_32344[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq30511){
var G__30512 = cljs.core.first(seq30511);
var seq30511__$1 = cljs.core.next(seq30511);
var G__30513 = cljs.core.first(seq30511__$1);
var seq30511__$2 = cljs.core.next(seq30511__$1);
var G__30514 = cljs.core.first(seq30511__$2);
var seq30511__$3 = cljs.core.next(seq30511__$2);
var self__5711__auto__ = this;
return self__5711__auto__.cljs$core$IFn$_invoke$arity$variadic(G__30512,G__30513,G__30514,seq30511__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async30533 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta30534){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta30534 = meta30534;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_30535,meta30534__$1){
var self__ = this;
var _30535__$1 = this;
return (new cljs.core.async.t_cljs$core$async30533(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta30534__$1));
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_30535){
var self__ = this;
var _30535__$1 = this;
return self__.meta30534;
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async30533.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error(["Assert failed: ",["mode must be one of: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)].join(''),"\n","(solo-modes mode)"].join('')));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async30533.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta30534","meta30534",796447015,null)], null);
}));

(cljs.core.async.t_cljs$core$async30533.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async30533.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async30533");

(cljs.core.async.t_cljs$core$async30533.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async30533");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async30533.
 */
cljs.core.async.__GT_t_cljs$core$async30533 = (function cljs$core$async$__GT_t_cljs$core$async30533(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta30534){
return (new cljs.core.async.t_cljs$core$async30533(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta30534));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && ((!(cljs.core.empty_QMARK_(solos))))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async30533(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__29288__auto___32363 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_30608){
var state_val_30609 = (state_30608[(1)]);
if((state_val_30609 === (7))){
var inst_30565 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
if(cljs.core.truth_(inst_30565)){
var statearr_30613_32364 = state_30608__$1;
(statearr_30613_32364[(1)] = (8));

} else {
var statearr_30615_32365 = state_30608__$1;
(statearr_30615_32365[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (20))){
var inst_30558 = (state_30608[(7)]);
var state_30608__$1 = state_30608;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_30608__$1,(23),out,inst_30558);
} else {
if((state_val_30609 === (1))){
var inst_30541 = calc_state();
var inst_30542 = cljs.core.__destructure_map(inst_30541);
var inst_30543 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30542,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_30544 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30542,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_30545 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30542,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_30546 = inst_30541;
var state_30608__$1 = (function (){var statearr_30617 = state_30608;
(statearr_30617[(8)] = inst_30544);

(statearr_30617[(9)] = inst_30545);

(statearr_30617[(10)] = inst_30546);

(statearr_30617[(11)] = inst_30543);

return statearr_30617;
})();
var statearr_30618_32366 = state_30608__$1;
(statearr_30618_32366[(2)] = null);

(statearr_30618_32366[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (24))){
var inst_30549 = (state_30608[(12)]);
var inst_30546 = inst_30549;
var state_30608__$1 = (function (){var statearr_30619 = state_30608;
(statearr_30619[(10)] = inst_30546);

return statearr_30619;
})();
var statearr_30620_32368 = state_30608__$1;
(statearr_30620_32368[(2)] = null);

(statearr_30620_32368[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (4))){
var inst_30560 = (state_30608[(13)]);
var inst_30558 = (state_30608[(7)]);
var inst_30557 = (state_30608[(2)]);
var inst_30558__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30557,(0),null);
var inst_30559 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_30557,(1),null);
var inst_30560__$1 = (inst_30558__$1 == null);
var state_30608__$1 = (function (){var statearr_30621 = state_30608;
(statearr_30621[(14)] = inst_30559);

(statearr_30621[(13)] = inst_30560__$1);

(statearr_30621[(7)] = inst_30558__$1);

return statearr_30621;
})();
if(cljs.core.truth_(inst_30560__$1)){
var statearr_30622_32369 = state_30608__$1;
(statearr_30622_32369[(1)] = (5));

} else {
var statearr_30623_32370 = state_30608__$1;
(statearr_30623_32370[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (15))){
var inst_30550 = (state_30608[(15)]);
var inst_30582 = (state_30608[(16)]);
var inst_30582__$1 = cljs.core.empty_QMARK_(inst_30550);
var state_30608__$1 = (function (){var statearr_30625 = state_30608;
(statearr_30625[(16)] = inst_30582__$1);

return statearr_30625;
})();
if(inst_30582__$1){
var statearr_30627_32371 = state_30608__$1;
(statearr_30627_32371[(1)] = (17));

} else {
var statearr_30628_32372 = state_30608__$1;
(statearr_30628_32372[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (21))){
var inst_30549 = (state_30608[(12)]);
var inst_30546 = inst_30549;
var state_30608__$1 = (function (){var statearr_30629 = state_30608;
(statearr_30629[(10)] = inst_30546);

return statearr_30629;
})();
var statearr_30630_32373 = state_30608__$1;
(statearr_30630_32373[(2)] = null);

(statearr_30630_32373[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (13))){
var inst_30572 = (state_30608[(2)]);
var inst_30573 = calc_state();
var inst_30546 = inst_30573;
var state_30608__$1 = (function (){var statearr_30631 = state_30608;
(statearr_30631[(10)] = inst_30546);

(statearr_30631[(17)] = inst_30572);

return statearr_30631;
})();
var statearr_30632_32374 = state_30608__$1;
(statearr_30632_32374[(2)] = null);

(statearr_30632_32374[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (22))){
var inst_30602 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
var statearr_30633_32375 = state_30608__$1;
(statearr_30633_32375[(2)] = inst_30602);

(statearr_30633_32375[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (6))){
var inst_30559 = (state_30608[(14)]);
var inst_30563 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_30559,change);
var state_30608__$1 = state_30608;
var statearr_30634_32376 = state_30608__$1;
(statearr_30634_32376[(2)] = inst_30563);

(statearr_30634_32376[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (25))){
var state_30608__$1 = state_30608;
var statearr_30636_32377 = state_30608__$1;
(statearr_30636_32377[(2)] = null);

(statearr_30636_32377[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (17))){
var inst_30551 = (state_30608[(18)]);
var inst_30559 = (state_30608[(14)]);
var inst_30584 = (inst_30551.cljs$core$IFn$_invoke$arity$1 ? inst_30551.cljs$core$IFn$_invoke$arity$1(inst_30559) : inst_30551.call(null,inst_30559));
var inst_30585 = cljs.core.not(inst_30584);
var state_30608__$1 = state_30608;
var statearr_30638_32378 = state_30608__$1;
(statearr_30638_32378[(2)] = inst_30585);

(statearr_30638_32378[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (3))){
var inst_30606 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
return cljs.core.async.impl.ioc_helpers.return_chan(state_30608__$1,inst_30606);
} else {
if((state_val_30609 === (12))){
var state_30608__$1 = state_30608;
var statearr_30639_32382 = state_30608__$1;
(statearr_30639_32382[(2)] = null);

(statearr_30639_32382[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (2))){
var inst_30546 = (state_30608[(10)]);
var inst_30549 = (state_30608[(12)]);
var inst_30549__$1 = cljs.core.__destructure_map(inst_30546);
var inst_30550 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30549__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_30551 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30549__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_30552 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30549__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_30608__$1 = (function (){var statearr_30640 = state_30608;
(statearr_30640[(18)] = inst_30551);

(statearr_30640[(15)] = inst_30550);

(statearr_30640[(12)] = inst_30549__$1);

return statearr_30640;
})();
return cljs.core.async.ioc_alts_BANG_(state_30608__$1,(4),inst_30552);
} else {
if((state_val_30609 === (23))){
var inst_30593 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
if(cljs.core.truth_(inst_30593)){
var statearr_30641_32386 = state_30608__$1;
(statearr_30641_32386[(1)] = (24));

} else {
var statearr_30642_32387 = state_30608__$1;
(statearr_30642_32387[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (19))){
var inst_30588 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
var statearr_30643_32388 = state_30608__$1;
(statearr_30643_32388[(2)] = inst_30588);

(statearr_30643_32388[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (11))){
var inst_30559 = (state_30608[(14)]);
var inst_30569 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_30559);
var state_30608__$1 = state_30608;
var statearr_30644_32389 = state_30608__$1;
(statearr_30644_32389[(2)] = inst_30569);

(statearr_30644_32389[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (9))){
var inst_30550 = (state_30608[(15)]);
var inst_30576 = (state_30608[(19)]);
var inst_30559 = (state_30608[(14)]);
var inst_30576__$1 = (inst_30550.cljs$core$IFn$_invoke$arity$1 ? inst_30550.cljs$core$IFn$_invoke$arity$1(inst_30559) : inst_30550.call(null,inst_30559));
var state_30608__$1 = (function (){var statearr_30645 = state_30608;
(statearr_30645[(19)] = inst_30576__$1);

return statearr_30645;
})();
if(cljs.core.truth_(inst_30576__$1)){
var statearr_30646_32390 = state_30608__$1;
(statearr_30646_32390[(1)] = (14));

} else {
var statearr_30647_32391 = state_30608__$1;
(statearr_30647_32391[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (5))){
var inst_30560 = (state_30608[(13)]);
var state_30608__$1 = state_30608;
var statearr_30648_32392 = state_30608__$1;
(statearr_30648_32392[(2)] = inst_30560);

(statearr_30648_32392[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (14))){
var inst_30576 = (state_30608[(19)]);
var state_30608__$1 = state_30608;
var statearr_30649_32393 = state_30608__$1;
(statearr_30649_32393[(2)] = inst_30576);

(statearr_30649_32393[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (26))){
var inst_30598 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
var statearr_30650_32394 = state_30608__$1;
(statearr_30650_32394[(2)] = inst_30598);

(statearr_30650_32394[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (16))){
var inst_30590 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
if(cljs.core.truth_(inst_30590)){
var statearr_30651_32400 = state_30608__$1;
(statearr_30651_32400[(1)] = (20));

} else {
var statearr_30652_32401 = state_30608__$1;
(statearr_30652_32401[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (10))){
var inst_30604 = (state_30608[(2)]);
var state_30608__$1 = state_30608;
var statearr_30653_32402 = state_30608__$1;
(statearr_30653_32402[(2)] = inst_30604);

(statearr_30653_32402[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (18))){
var inst_30582 = (state_30608[(16)]);
var state_30608__$1 = state_30608;
var statearr_30654_32403 = state_30608__$1;
(statearr_30654_32403[(2)] = inst_30582);

(statearr_30654_32403[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30609 === (8))){
var inst_30558 = (state_30608[(7)]);
var inst_30567 = (inst_30558 == null);
var state_30608__$1 = state_30608;
if(cljs.core.truth_(inst_30567)){
var statearr_30655_32404 = state_30608__$1;
(statearr_30655_32404[(1)] = (11));

} else {
var statearr_30656_32405 = state_30608__$1;
(statearr_30656_32405[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__28354__auto__ = null;
var cljs$core$async$mix_$_state_machine__28354__auto____0 = (function (){
var statearr_30659 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_30659[(0)] = cljs$core$async$mix_$_state_machine__28354__auto__);

(statearr_30659[(1)] = (1));

return statearr_30659;
});
var cljs$core$async$mix_$_state_machine__28354__auto____1 = (function (state_30608){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_30608);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e30660){var ex__28357__auto__ = e30660;
var statearr_30661_32412 = state_30608;
(statearr_30661_32412[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_30608[(4)]))){
var statearr_30662_32413 = state_30608;
(statearr_30662_32413[(1)] = cljs.core.first((state_30608[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32414 = state_30608;
state_30608 = G__32414;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__28354__auto__ = function(state_30608){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__28354__auto____1.call(this,state_30608);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__28354__auto____0;
cljs$core$async$mix_$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__28354__auto____1;
return cljs$core$async$mix_$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_30670 = f__29289__auto__();
(statearr_30670[(6)] = c__29288__auto___32363);

return statearr_30670;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_32416 = (function (p,v,ch,close_QMARK_){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5351__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5349__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5349__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_32416(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_32421 = (function (p,v,ch){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5351__auto__.call(null,p,v,ch));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5349__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_32421(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_32422 = (function() {
var G__32423 = null;
var G__32423__1 = (function (p){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5351__auto__.call(null,p));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5349__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__32423__2 = (function (p,v){
var x__5350__auto__ = (((p == null))?null:p);
var m__5351__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5350__auto__)]);
if((!((m__5351__auto__ == null)))){
return (m__5351__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5351__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5351__auto__.call(null,p,v));
} else {
var m__5349__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5349__auto__ == null)))){
return (m__5349__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5349__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5349__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__32423 = function(p,v){
switch(arguments.length){
case 1:
return G__32423__1.call(this,p);
case 2:
return G__32423__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__32423.cljs$core$IFn$_invoke$arity$1 = G__32423__1;
G__32423.cljs$core$IFn$_invoke$arity$2 = G__32423__2;
return G__32423;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__30682 = arguments.length;
switch (G__30682) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_32422(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_32422(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async30741 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta30742){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta30742 = meta30742;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_30743,meta30742__$1){
var self__ = this;
var _30743__$1 = this;
return (new cljs.core.async.t_cljs$core$async30741(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta30742__$1));
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_30743){
var self__ = this;
var _30743__$1 = this;
return self__.meta30742;
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5804__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5804__auto__)){
var m = temp__5804__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async30741.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async30741.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta30742","meta30742",-990770185,null)], null);
}));

(cljs.core.async.t_cljs$core$async30741.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async30741.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async30741");

(cljs.core.async.t_cljs$core$async30741.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async30741");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async30741.
 */
cljs.core.async.__GT_t_cljs$core$async30741 = (function cljs$core$async$__GT_t_cljs$core$async30741(ch,topic_fn,buf_fn,mults,ensure_mult,meta30742){
return (new cljs.core.async.t_cljs$core$async30741(ch,topic_fn,buf_fn,mults,ensure_mult,meta30742));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__30706 = arguments.length;
switch (G__30706) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5002__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5002__auto__)){
return or__5002__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__30683_SHARP_){
if(cljs.core.truth_((p1__30683_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__30683_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__30683_SHARP_.call(null,topic)))){
return p1__30683_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__30683_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async30741(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__29288__auto___32450 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_30834){
var state_val_30836 = (state_30834[(1)]);
if((state_val_30836 === (7))){
var inst_30828 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30840_32455 = state_30834__$1;
(statearr_30840_32455[(2)] = inst_30828);

(statearr_30840_32455[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (20))){
var state_30834__$1 = state_30834;
var statearr_30841_32458 = state_30834__$1;
(statearr_30841_32458[(2)] = null);

(statearr_30841_32458[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (1))){
var state_30834__$1 = state_30834;
var statearr_30844_32459 = state_30834__$1;
(statearr_30844_32459[(2)] = null);

(statearr_30844_32459[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (24))){
var inst_30811 = (state_30834[(7)]);
var inst_30820 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_30811);
var state_30834__$1 = state_30834;
var statearr_30846_32461 = state_30834__$1;
(statearr_30846_32461[(2)] = inst_30820);

(statearr_30846_32461[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (4))){
var inst_30759 = (state_30834[(8)]);
var inst_30759__$1 = (state_30834[(2)]);
var inst_30760 = (inst_30759__$1 == null);
var state_30834__$1 = (function (){var statearr_30847 = state_30834;
(statearr_30847[(8)] = inst_30759__$1);

return statearr_30847;
})();
if(cljs.core.truth_(inst_30760)){
var statearr_30848_32462 = state_30834__$1;
(statearr_30848_32462[(1)] = (5));

} else {
var statearr_30849_32468 = state_30834__$1;
(statearr_30849_32468[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (15))){
var inst_30803 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30850_32471 = state_30834__$1;
(statearr_30850_32471[(2)] = inst_30803);

(statearr_30850_32471[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (21))){
var inst_30825 = (state_30834[(2)]);
var state_30834__$1 = (function (){var statearr_30851 = state_30834;
(statearr_30851[(9)] = inst_30825);

return statearr_30851;
})();
var statearr_30852_32476 = state_30834__$1;
(statearr_30852_32476[(2)] = null);

(statearr_30852_32476[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (13))){
var inst_30785 = (state_30834[(10)]);
var inst_30787 = cljs.core.chunked_seq_QMARK_(inst_30785);
var state_30834__$1 = state_30834;
if(inst_30787){
var statearr_30854_32481 = state_30834__$1;
(statearr_30854_32481[(1)] = (16));

} else {
var statearr_30855_32482 = state_30834__$1;
(statearr_30855_32482[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (22))){
var inst_30817 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
if(cljs.core.truth_(inst_30817)){
var statearr_30856_32484 = state_30834__$1;
(statearr_30856_32484[(1)] = (23));

} else {
var statearr_30857_32485 = state_30834__$1;
(statearr_30857_32485[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (6))){
var inst_30813 = (state_30834[(11)]);
var inst_30811 = (state_30834[(7)]);
var inst_30759 = (state_30834[(8)]);
var inst_30811__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_30759) : topic_fn.call(null,inst_30759));
var inst_30812 = cljs.core.deref(mults);
var inst_30813__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_30812,inst_30811__$1);
var state_30834__$1 = (function (){var statearr_30858 = state_30834;
(statearr_30858[(11)] = inst_30813__$1);

(statearr_30858[(7)] = inst_30811__$1);

return statearr_30858;
})();
if(cljs.core.truth_(inst_30813__$1)){
var statearr_30859_32490 = state_30834__$1;
(statearr_30859_32490[(1)] = (19));

} else {
var statearr_30860_32491 = state_30834__$1;
(statearr_30860_32491[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (25))){
var inst_30822 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30861_32492 = state_30834__$1;
(statearr_30861_32492[(2)] = inst_30822);

(statearr_30861_32492[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (17))){
var inst_30785 = (state_30834[(10)]);
var inst_30794 = cljs.core.first(inst_30785);
var inst_30795 = cljs.core.async.muxch_STAR_(inst_30794);
var inst_30796 = cljs.core.async.close_BANG_(inst_30795);
var inst_30797 = cljs.core.next(inst_30785);
var inst_30769 = inst_30797;
var inst_30770 = null;
var inst_30771 = (0);
var inst_30772 = (0);
var state_30834__$1 = (function (){var statearr_30862 = state_30834;
(statearr_30862[(12)] = inst_30772);

(statearr_30862[(13)] = inst_30771);

(statearr_30862[(14)] = inst_30769);

(statearr_30862[(15)] = inst_30796);

(statearr_30862[(16)] = inst_30770);

return statearr_30862;
})();
var statearr_30863_32504 = state_30834__$1;
(statearr_30863_32504[(2)] = null);

(statearr_30863_32504[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (3))){
var inst_30830 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
return cljs.core.async.impl.ioc_helpers.return_chan(state_30834__$1,inst_30830);
} else {
if((state_val_30836 === (12))){
var inst_30805 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30867_32505 = state_30834__$1;
(statearr_30867_32505[(2)] = inst_30805);

(statearr_30867_32505[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (2))){
var state_30834__$1 = state_30834;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_30834__$1,(4),ch);
} else {
if((state_val_30836 === (23))){
var state_30834__$1 = state_30834;
var statearr_30868_32506 = state_30834__$1;
(statearr_30868_32506[(2)] = null);

(statearr_30868_32506[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (19))){
var inst_30813 = (state_30834[(11)]);
var inst_30759 = (state_30834[(8)]);
var inst_30815 = cljs.core.async.muxch_STAR_(inst_30813);
var state_30834__$1 = state_30834;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_30834__$1,(22),inst_30815,inst_30759);
} else {
if((state_val_30836 === (11))){
var inst_30769 = (state_30834[(14)]);
var inst_30785 = (state_30834[(10)]);
var inst_30785__$1 = cljs.core.seq(inst_30769);
var state_30834__$1 = (function (){var statearr_30869 = state_30834;
(statearr_30869[(10)] = inst_30785__$1);

return statearr_30869;
})();
if(inst_30785__$1){
var statearr_30870_32515 = state_30834__$1;
(statearr_30870_32515[(1)] = (13));

} else {
var statearr_30871_32516 = state_30834__$1;
(statearr_30871_32516[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (9))){
var inst_30807 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30874_32517 = state_30834__$1;
(statearr_30874_32517[(2)] = inst_30807);

(statearr_30874_32517[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (5))){
var inst_30766 = cljs.core.deref(mults);
var inst_30767 = cljs.core.vals(inst_30766);
var inst_30768 = cljs.core.seq(inst_30767);
var inst_30769 = inst_30768;
var inst_30770 = null;
var inst_30771 = (0);
var inst_30772 = (0);
var state_30834__$1 = (function (){var statearr_30875 = state_30834;
(statearr_30875[(12)] = inst_30772);

(statearr_30875[(13)] = inst_30771);

(statearr_30875[(14)] = inst_30769);

(statearr_30875[(16)] = inst_30770);

return statearr_30875;
})();
var statearr_30876_32524 = state_30834__$1;
(statearr_30876_32524[(2)] = null);

(statearr_30876_32524[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (14))){
var state_30834__$1 = state_30834;
var statearr_30880_32525 = state_30834__$1;
(statearr_30880_32525[(2)] = null);

(statearr_30880_32525[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (16))){
var inst_30785 = (state_30834[(10)]);
var inst_30789 = cljs.core.chunk_first(inst_30785);
var inst_30790 = cljs.core.chunk_rest(inst_30785);
var inst_30791 = cljs.core.count(inst_30789);
var inst_30769 = inst_30790;
var inst_30770 = inst_30789;
var inst_30771 = inst_30791;
var inst_30772 = (0);
var state_30834__$1 = (function (){var statearr_30886 = state_30834;
(statearr_30886[(12)] = inst_30772);

(statearr_30886[(13)] = inst_30771);

(statearr_30886[(14)] = inst_30769);

(statearr_30886[(16)] = inst_30770);

return statearr_30886;
})();
var statearr_30888_32528 = state_30834__$1;
(statearr_30888_32528[(2)] = null);

(statearr_30888_32528[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (10))){
var inst_30772 = (state_30834[(12)]);
var inst_30771 = (state_30834[(13)]);
var inst_30769 = (state_30834[(14)]);
var inst_30770 = (state_30834[(16)]);
var inst_30777 = cljs.core._nth(inst_30770,inst_30772);
var inst_30778 = cljs.core.async.muxch_STAR_(inst_30777);
var inst_30779 = cljs.core.async.close_BANG_(inst_30778);
var inst_30782 = (inst_30772 + (1));
var tmp30877 = inst_30771;
var tmp30878 = inst_30769;
var tmp30879 = inst_30770;
var inst_30769__$1 = tmp30878;
var inst_30770__$1 = tmp30879;
var inst_30771__$1 = tmp30877;
var inst_30772__$1 = inst_30782;
var state_30834__$1 = (function (){var statearr_30893 = state_30834;
(statearr_30893[(12)] = inst_30772__$1);

(statearr_30893[(13)] = inst_30771__$1);

(statearr_30893[(17)] = inst_30779);

(statearr_30893[(14)] = inst_30769__$1);

(statearr_30893[(16)] = inst_30770__$1);

return statearr_30893;
})();
var statearr_30894_32550 = state_30834__$1;
(statearr_30894_32550[(2)] = null);

(statearr_30894_32550[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (18))){
var inst_30800 = (state_30834[(2)]);
var state_30834__$1 = state_30834;
var statearr_30895_32555 = state_30834__$1;
(statearr_30895_32555[(2)] = inst_30800);

(statearr_30895_32555[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30836 === (8))){
var inst_30772 = (state_30834[(12)]);
var inst_30771 = (state_30834[(13)]);
var inst_30774 = (inst_30772 < inst_30771);
var inst_30775 = inst_30774;
var state_30834__$1 = state_30834;
if(cljs.core.truth_(inst_30775)){
var statearr_30896_32558 = state_30834__$1;
(statearr_30896_32558[(1)] = (10));

} else {
var statearr_30897_32559 = state_30834__$1;
(statearr_30897_32559[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_30899 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_30899[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_30899[(1)] = (1));

return statearr_30899;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_30834){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_30834);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e30900){var ex__28357__auto__ = e30900;
var statearr_30901_32566 = state_30834;
(statearr_30901_32566[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_30834[(4)]))){
var statearr_30902_32568 = state_30834;
(statearr_30902_32568[(1)] = cljs.core.first((state_30834[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32570 = state_30834;
state_30834 = G__32570;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_30834){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_30834);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_30907 = f__29289__auto__();
(statearr_30907[(6)] = c__29288__auto___32450);

return statearr_30907;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__30909 = arguments.length;
switch (G__30909) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__30915 = arguments.length;
switch (G__30915) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__30925 = arguments.length;
switch (G__30925) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__29288__auto___32594 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_30973){
var state_val_30974 = (state_30973[(1)]);
if((state_val_30974 === (7))){
var state_30973__$1 = state_30973;
var statearr_30982_32595 = state_30973__$1;
(statearr_30982_32595[(2)] = null);

(statearr_30982_32595[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (1))){
var state_30973__$1 = state_30973;
var statearr_30983_32596 = state_30973__$1;
(statearr_30983_32596[(2)] = null);

(statearr_30983_32596[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (4))){
var inst_30934 = (state_30973[(7)]);
var inst_30933 = (state_30973[(8)]);
var inst_30936 = (inst_30934 < inst_30933);
var state_30973__$1 = state_30973;
if(cljs.core.truth_(inst_30936)){
var statearr_30984_32598 = state_30973__$1;
(statearr_30984_32598[(1)] = (6));

} else {
var statearr_30987_32599 = state_30973__$1;
(statearr_30987_32599[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (15))){
var inst_30959 = (state_30973[(9)]);
var inst_30964 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_30959);
var state_30973__$1 = state_30973;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_30973__$1,(17),out,inst_30964);
} else {
if((state_val_30974 === (13))){
var inst_30959 = (state_30973[(9)]);
var inst_30959__$1 = (state_30973[(2)]);
var inst_30960 = cljs.core.some(cljs.core.nil_QMARK_,inst_30959__$1);
var state_30973__$1 = (function (){var statearr_30992 = state_30973;
(statearr_30992[(9)] = inst_30959__$1);

return statearr_30992;
})();
if(cljs.core.truth_(inst_30960)){
var statearr_30993_32603 = state_30973__$1;
(statearr_30993_32603[(1)] = (14));

} else {
var statearr_30994_32604 = state_30973__$1;
(statearr_30994_32604[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (6))){
var state_30973__$1 = state_30973;
var statearr_30995_32605 = state_30973__$1;
(statearr_30995_32605[(2)] = null);

(statearr_30995_32605[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (17))){
var inst_30966 = (state_30973[(2)]);
var state_30973__$1 = (function (){var statearr_31002 = state_30973;
(statearr_31002[(10)] = inst_30966);

return statearr_31002;
})();
var statearr_31003_32608 = state_30973__$1;
(statearr_31003_32608[(2)] = null);

(statearr_31003_32608[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (3))){
var inst_30971 = (state_30973[(2)]);
var state_30973__$1 = state_30973;
return cljs.core.async.impl.ioc_helpers.return_chan(state_30973__$1,inst_30971);
} else {
if((state_val_30974 === (12))){
var _ = (function (){var statearr_31005 = state_30973;
(statearr_31005[(4)] = cljs.core.rest((state_30973[(4)])));

return statearr_31005;
})();
var state_30973__$1 = state_30973;
var ex31001 = (state_30973__$1[(2)]);
var statearr_31006_32611 = state_30973__$1;
(statearr_31006_32611[(5)] = ex31001);


if((ex31001 instanceof Object)){
var statearr_31011_32612 = state_30973__$1;
(statearr_31011_32612[(1)] = (11));

(statearr_31011_32612[(5)] = null);

} else {
throw ex31001;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (2))){
var inst_30932 = cljs.core.reset_BANG_(dctr,cnt);
var inst_30933 = cnt;
var inst_30934 = (0);
var state_30973__$1 = (function (){var statearr_31014 = state_30973;
(statearr_31014[(7)] = inst_30934);

(statearr_31014[(8)] = inst_30933);

(statearr_31014[(11)] = inst_30932);

return statearr_31014;
})();
var statearr_31015_32629 = state_30973__$1;
(statearr_31015_32629[(2)] = null);

(statearr_31015_32629[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (11))){
var inst_30938 = (state_30973[(2)]);
var inst_30939 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_30973__$1 = (function (){var statearr_31016 = state_30973;
(statearr_31016[(12)] = inst_30938);

return statearr_31016;
})();
var statearr_31017_32642 = state_30973__$1;
(statearr_31017_32642[(2)] = inst_30939);

(statearr_31017_32642[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (9))){
var inst_30934 = (state_30973[(7)]);
var _ = (function (){var statearr_31021 = state_30973;
(statearr_31021[(4)] = cljs.core.cons((12),(state_30973[(4)])));

return statearr_31021;
})();
var inst_30945 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_30934) : chs__$1.call(null,inst_30934));
var inst_30946 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_30934) : done.call(null,inst_30934));
var inst_30947 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_30945,inst_30946);
var ___$1 = (function (){var statearr_31022 = state_30973;
(statearr_31022[(4)] = cljs.core.rest((state_30973[(4)])));

return statearr_31022;
})();
var state_30973__$1 = state_30973;
var statearr_31023_32651 = state_30973__$1;
(statearr_31023_32651[(2)] = inst_30947);

(statearr_31023_32651[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (5))){
var inst_30957 = (state_30973[(2)]);
var state_30973__$1 = (function (){var statearr_31024 = state_30973;
(statearr_31024[(13)] = inst_30957);

return statearr_31024;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_30973__$1,(13),dchan);
} else {
if((state_val_30974 === (14))){
var inst_30962 = cljs.core.async.close_BANG_(out);
var state_30973__$1 = state_30973;
var statearr_31025_32659 = state_30973__$1;
(statearr_31025_32659[(2)] = inst_30962);

(statearr_31025_32659[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (16))){
var inst_30969 = (state_30973[(2)]);
var state_30973__$1 = state_30973;
var statearr_31026_32665 = state_30973__$1;
(statearr_31026_32665[(2)] = inst_30969);

(statearr_31026_32665[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (10))){
var inst_30934 = (state_30973[(7)]);
var inst_30950 = (state_30973[(2)]);
var inst_30951 = (inst_30934 + (1));
var inst_30934__$1 = inst_30951;
var state_30973__$1 = (function (){var statearr_31027 = state_30973;
(statearr_31027[(14)] = inst_30950);

(statearr_31027[(7)] = inst_30934__$1);

return statearr_31027;
})();
var statearr_31028_32676 = state_30973__$1;
(statearr_31028_32676[(2)] = null);

(statearr_31028_32676[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_30974 === (8))){
var inst_30955 = (state_30973[(2)]);
var state_30973__$1 = state_30973;
var statearr_31029_32690 = state_30973__$1;
(statearr_31029_32690[(2)] = inst_30955);

(statearr_31029_32690[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31030 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31030[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31030[(1)] = (1));

return statearr_31030;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_30973){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_30973);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31032){var ex__28357__auto__ = e31032;
var statearr_31033_32705 = state_30973;
(statearr_31033_32705[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_30973[(4)]))){
var statearr_31034_32710 = state_30973;
(statearr_31034_32710[(1)] = cljs.core.first((state_30973[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32715 = state_30973;
state_30973 = G__32715;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_30973){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_30973);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31038 = f__29289__auto__();
(statearr_31038[(6)] = c__29288__auto___32594);

return statearr_31038;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__31041 = arguments.length;
switch (G__31041) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___32743 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31073){
var state_val_31074 = (state_31073[(1)]);
if((state_val_31074 === (7))){
var inst_31053 = (state_31073[(7)]);
var inst_31052 = (state_31073[(8)]);
var inst_31052__$1 = (state_31073[(2)]);
var inst_31053__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_31052__$1,(0),null);
var inst_31054 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_31052__$1,(1),null);
var inst_31055 = (inst_31053__$1 == null);
var state_31073__$1 = (function (){var statearr_31076 = state_31073;
(statearr_31076[(7)] = inst_31053__$1);

(statearr_31076[(8)] = inst_31052__$1);

(statearr_31076[(9)] = inst_31054);

return statearr_31076;
})();
if(cljs.core.truth_(inst_31055)){
var statearr_31077_32745 = state_31073__$1;
(statearr_31077_32745[(1)] = (8));

} else {
var statearr_31078_32746 = state_31073__$1;
(statearr_31078_32746[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (1))){
var inst_31042 = cljs.core.vec(chs);
var inst_31043 = inst_31042;
var state_31073__$1 = (function (){var statearr_31079 = state_31073;
(statearr_31079[(10)] = inst_31043);

return statearr_31079;
})();
var statearr_31080_32756 = state_31073__$1;
(statearr_31080_32756[(2)] = null);

(statearr_31080_32756[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (4))){
var inst_31043 = (state_31073[(10)]);
var state_31073__$1 = state_31073;
return cljs.core.async.ioc_alts_BANG_(state_31073__$1,(7),inst_31043);
} else {
if((state_val_31074 === (6))){
var inst_31069 = (state_31073[(2)]);
var state_31073__$1 = state_31073;
var statearr_31082_32771 = state_31073__$1;
(statearr_31082_32771[(2)] = inst_31069);

(statearr_31082_32771[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (3))){
var inst_31071 = (state_31073[(2)]);
var state_31073__$1 = state_31073;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31073__$1,inst_31071);
} else {
if((state_val_31074 === (2))){
var inst_31043 = (state_31073[(10)]);
var inst_31045 = cljs.core.count(inst_31043);
var inst_31046 = (inst_31045 > (0));
var state_31073__$1 = state_31073;
if(cljs.core.truth_(inst_31046)){
var statearr_31093_32780 = state_31073__$1;
(statearr_31093_32780[(1)] = (4));

} else {
var statearr_31094_32781 = state_31073__$1;
(statearr_31094_32781[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (11))){
var inst_31043 = (state_31073[(10)]);
var inst_31062 = (state_31073[(2)]);
var tmp31089 = inst_31043;
var inst_31043__$1 = tmp31089;
var state_31073__$1 = (function (){var statearr_31095 = state_31073;
(statearr_31095[(10)] = inst_31043__$1);

(statearr_31095[(11)] = inst_31062);

return statearr_31095;
})();
var statearr_31096_32786 = state_31073__$1;
(statearr_31096_32786[(2)] = null);

(statearr_31096_32786[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (9))){
var inst_31053 = (state_31073[(7)]);
var state_31073__$1 = state_31073;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31073__$1,(11),out,inst_31053);
} else {
if((state_val_31074 === (5))){
var inst_31067 = cljs.core.async.close_BANG_(out);
var state_31073__$1 = state_31073;
var statearr_31100_32801 = state_31073__$1;
(statearr_31100_32801[(2)] = inst_31067);

(statearr_31100_32801[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (10))){
var inst_31065 = (state_31073[(2)]);
var state_31073__$1 = state_31073;
var statearr_31101_32809 = state_31073__$1;
(statearr_31101_32809[(2)] = inst_31065);

(statearr_31101_32809[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31074 === (8))){
var inst_31043 = (state_31073[(10)]);
var inst_31053 = (state_31073[(7)]);
var inst_31052 = (state_31073[(8)]);
var inst_31054 = (state_31073[(9)]);
var inst_31057 = (function (){var cs = inst_31043;
var vec__31048 = inst_31052;
var v = inst_31053;
var c = inst_31054;
return (function (p1__31039_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__31039_SHARP_);
});
})();
var inst_31058 = cljs.core.filterv(inst_31057,inst_31043);
var inst_31043__$1 = inst_31058;
var state_31073__$1 = (function (){var statearr_31102 = state_31073;
(statearr_31102[(10)] = inst_31043__$1);

return statearr_31102;
})();
var statearr_31103_32826 = state_31073__$1;
(statearr_31103_32826[(2)] = null);

(statearr_31103_32826[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31104 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31104[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31104[(1)] = (1));

return statearr_31104;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31073){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31073);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31105){var ex__28357__auto__ = e31105;
var statearr_31106_32850 = state_31073;
(statearr_31106_32850[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31073[(4)]))){
var statearr_31107_32851 = state_31073;
(statearr_31107_32851[(1)] = cljs.core.first((state_31073[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32852 = state_31073;
state_31073 = G__32852;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31073){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31073);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31109 = f__29289__auto__();
(statearr_31109[(6)] = c__29288__auto___32743);

return statearr_31109;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__31114 = arguments.length;
switch (G__31114) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___32879 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31142){
var state_val_31143 = (state_31142[(1)]);
if((state_val_31143 === (7))){
var inst_31123 = (state_31142[(7)]);
var inst_31123__$1 = (state_31142[(2)]);
var inst_31124 = (inst_31123__$1 == null);
var inst_31125 = cljs.core.not(inst_31124);
var state_31142__$1 = (function (){var statearr_31144 = state_31142;
(statearr_31144[(7)] = inst_31123__$1);

return statearr_31144;
})();
if(inst_31125){
var statearr_31146_32885 = state_31142__$1;
(statearr_31146_32885[(1)] = (8));

} else {
var statearr_31147_32886 = state_31142__$1;
(statearr_31147_32886[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (1))){
var inst_31118 = (0);
var state_31142__$1 = (function (){var statearr_31152 = state_31142;
(statearr_31152[(8)] = inst_31118);

return statearr_31152;
})();
var statearr_31153_32890 = state_31142__$1;
(statearr_31153_32890[(2)] = null);

(statearr_31153_32890[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (4))){
var state_31142__$1 = state_31142;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31142__$1,(7),ch);
} else {
if((state_val_31143 === (6))){
var inst_31137 = (state_31142[(2)]);
var state_31142__$1 = state_31142;
var statearr_31154_32891 = state_31142__$1;
(statearr_31154_32891[(2)] = inst_31137);

(statearr_31154_32891[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (3))){
var inst_31139 = (state_31142[(2)]);
var inst_31140 = cljs.core.async.close_BANG_(out);
var state_31142__$1 = (function (){var statearr_31155 = state_31142;
(statearr_31155[(9)] = inst_31139);

return statearr_31155;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_31142__$1,inst_31140);
} else {
if((state_val_31143 === (2))){
var inst_31118 = (state_31142[(8)]);
var inst_31120 = (inst_31118 < n);
var state_31142__$1 = state_31142;
if(cljs.core.truth_(inst_31120)){
var statearr_31156_32899 = state_31142__$1;
(statearr_31156_32899[(1)] = (4));

} else {
var statearr_31157_32900 = state_31142__$1;
(statearr_31157_32900[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (11))){
var inst_31118 = (state_31142[(8)]);
var inst_31128 = (state_31142[(2)]);
var inst_31129 = (inst_31118 + (1));
var inst_31118__$1 = inst_31129;
var state_31142__$1 = (function (){var statearr_31159 = state_31142;
(statearr_31159[(10)] = inst_31128);

(statearr_31159[(8)] = inst_31118__$1);

return statearr_31159;
})();
var statearr_31160_32901 = state_31142__$1;
(statearr_31160_32901[(2)] = null);

(statearr_31160_32901[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (9))){
var state_31142__$1 = state_31142;
var statearr_31161_32902 = state_31142__$1;
(statearr_31161_32902[(2)] = null);

(statearr_31161_32902[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (5))){
var state_31142__$1 = state_31142;
var statearr_31165_32907 = state_31142__$1;
(statearr_31165_32907[(2)] = null);

(statearr_31165_32907[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (10))){
var inst_31134 = (state_31142[(2)]);
var state_31142__$1 = state_31142;
var statearr_31166_32909 = state_31142__$1;
(statearr_31166_32909[(2)] = inst_31134);

(statearr_31166_32909[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31143 === (8))){
var inst_31123 = (state_31142[(7)]);
var state_31142__$1 = state_31142;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31142__$1,(11),out,inst_31123);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31167 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_31167[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31167[(1)] = (1));

return statearr_31167;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31142){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31142);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31168){var ex__28357__auto__ = e31168;
var statearr_31177_32910 = state_31142;
(statearr_31177_32910[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31142[(4)]))){
var statearr_31184_32911 = state_31142;
(statearr_31184_32911[(1)] = cljs.core.first((state_31142[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__32912 = state_31142;
state_31142 = G__32912;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31142){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31142);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31191 = f__29289__auto__();
(statearr_31191[(6)] = c__29288__auto___32879);

return statearr_31191;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31218 = (function (f,ch,meta31202,_,fn1,meta31219){
this.f = f;
this.ch = ch;
this.meta31202 = meta31202;
this._ = _;
this.fn1 = fn1;
this.meta31219 = meta31219;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31220,meta31219__$1){
var self__ = this;
var _31220__$1 = this;
return (new cljs.core.async.t_cljs$core$async31218(self__.f,self__.ch,self__.meta31202,self__._,self__.fn1,meta31219__$1));
}));

(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31220){
var self__ = this;
var _31220__$1 = this;
return self__.meta31219;
}));

(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async31218.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__31192_SHARP_){
var G__31222 = (((p1__31192_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__31192_SHARP_) : self__.f.call(null,p1__31192_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__31222) : f1.call(null,G__31222));
});
}));

(cljs.core.async.t_cljs$core$async31218.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta31202","meta31202",-202890703,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async31201","cljs.core.async/t_cljs$core$async31201",-1786187161,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta31219","meta31219",1989407213,null)], null);
}));

(cljs.core.async.t_cljs$core$async31218.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31218.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31218");

(cljs.core.async.t_cljs$core$async31218.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31218");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31218.
 */
cljs.core.async.__GT_t_cljs$core$async31218 = (function cljs$core$async$__GT_t_cljs$core$async31218(f,ch,meta31202,_,fn1,meta31219){
return (new cljs.core.async.t_cljs$core$async31218(f,ch,meta31202,_,fn1,meta31219));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31201 = (function (f,ch,meta31202){
this.f = f;
this.ch = ch;
this.meta31202 = meta31202;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31203,meta31202__$1){
var self__ = this;
var _31203__$1 = this;
return (new cljs.core.async.t_cljs$core$async31201(self__.f,self__.ch,meta31202__$1));
}));

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31203){
var self__ = this;
var _31203__$1 = this;
return self__.meta31202;
}));

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async31218(self__.f,self__.ch,self__.meta31202,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5000__auto__ = ret;
if(cljs.core.truth_(and__5000__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5000__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__31226 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__31226) : self__.f.call(null,G__31226));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31201.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async31201.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta31202","meta31202",-202890703,null)], null);
}));

(cljs.core.async.t_cljs$core$async31201.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31201.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31201");

(cljs.core.async.t_cljs$core$async31201.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31201");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31201.
 */
cljs.core.async.__GT_t_cljs$core$async31201 = (function cljs$core$async$__GT_t_cljs$core$async31201(f,ch,meta31202){
return (new cljs.core.async.t_cljs$core$async31201(f,ch,meta31202));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async31201(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31227 = (function (f,ch,meta31228){
this.f = f;
this.ch = ch;
this.meta31228 = meta31228;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31229,meta31228__$1){
var self__ = this;
var _31229__$1 = this;
return (new cljs.core.async.t_cljs$core$async31227(self__.f,self__.ch,meta31228__$1));
}));

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31229){
var self__ = this;
var _31229__$1 = this;
return self__.meta31228;
}));

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31227.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async31227.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta31228","meta31228",-986017410,null)], null);
}));

(cljs.core.async.t_cljs$core$async31227.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31227.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31227");

(cljs.core.async.t_cljs$core$async31227.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31227");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31227.
 */
cljs.core.async.__GT_t_cljs$core$async31227 = (function cljs$core$async$__GT_t_cljs$core$async31227(f,ch,meta31228){
return (new cljs.core.async.t_cljs$core$async31227(f,ch,meta31228));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async31227(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async31230 = (function (p,ch,meta31231){
this.p = p;
this.ch = ch;
this.meta31231 = meta31231;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_31232,meta31231__$1){
var self__ = this;
var _31232__$1 = this;
return (new cljs.core.async.t_cljs$core$async31230(self__.p,self__.ch,meta31231__$1));
}));

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_31232){
var self__ = this;
var _31232__$1 = this;
return self__.meta31231;
}));

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async31230.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async31230.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta31231","meta31231",2091065960,null)], null);
}));

(cljs.core.async.t_cljs$core$async31230.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async31230.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async31230");

(cljs.core.async.t_cljs$core$async31230.cljs$lang$ctorPrWriter = (function (this__5287__auto__,writer__5288__auto__,opt__5289__auto__){
return cljs.core._write(writer__5288__auto__,"cljs.core.async/t_cljs$core$async31230");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async31230.
 */
cljs.core.async.__GT_t_cljs$core$async31230 = (function cljs$core$async$__GT_t_cljs$core$async31230(p,ch,meta31231){
return (new cljs.core.async.t_cljs$core$async31230(p,ch,meta31231));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async31230(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__31237 = arguments.length;
switch (G__31237) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___32977 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31258){
var state_val_31259 = (state_31258[(1)]);
if((state_val_31259 === (7))){
var inst_31254 = (state_31258[(2)]);
var state_31258__$1 = state_31258;
var statearr_31263_32978 = state_31258__$1;
(statearr_31263_32978[(2)] = inst_31254);

(statearr_31263_32978[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (1))){
var state_31258__$1 = state_31258;
var statearr_31266_32979 = state_31258__$1;
(statearr_31266_32979[(2)] = null);

(statearr_31266_32979[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (4))){
var inst_31240 = (state_31258[(7)]);
var inst_31240__$1 = (state_31258[(2)]);
var inst_31241 = (inst_31240__$1 == null);
var state_31258__$1 = (function (){var statearr_31270 = state_31258;
(statearr_31270[(7)] = inst_31240__$1);

return statearr_31270;
})();
if(cljs.core.truth_(inst_31241)){
var statearr_31271_32984 = state_31258__$1;
(statearr_31271_32984[(1)] = (5));

} else {
var statearr_31272_32989 = state_31258__$1;
(statearr_31272_32989[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (6))){
var inst_31240 = (state_31258[(7)]);
var inst_31245 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_31240) : p.call(null,inst_31240));
var state_31258__$1 = state_31258;
if(cljs.core.truth_(inst_31245)){
var statearr_31276_32991 = state_31258__$1;
(statearr_31276_32991[(1)] = (8));

} else {
var statearr_31277_32992 = state_31258__$1;
(statearr_31277_32992[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (3))){
var inst_31256 = (state_31258[(2)]);
var state_31258__$1 = state_31258;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31258__$1,inst_31256);
} else {
if((state_val_31259 === (2))){
var state_31258__$1 = state_31258;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31258__$1,(4),ch);
} else {
if((state_val_31259 === (11))){
var inst_31248 = (state_31258[(2)]);
var state_31258__$1 = state_31258;
var statearr_31278_32997 = state_31258__$1;
(statearr_31278_32997[(2)] = inst_31248);

(statearr_31278_32997[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (9))){
var state_31258__$1 = state_31258;
var statearr_31279_33003 = state_31258__$1;
(statearr_31279_33003[(2)] = null);

(statearr_31279_33003[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (5))){
var inst_31243 = cljs.core.async.close_BANG_(out);
var state_31258__$1 = state_31258;
var statearr_31280_33006 = state_31258__$1;
(statearr_31280_33006[(2)] = inst_31243);

(statearr_31280_33006[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (10))){
var inst_31251 = (state_31258[(2)]);
var state_31258__$1 = (function (){var statearr_31281 = state_31258;
(statearr_31281[(8)] = inst_31251);

return statearr_31281;
})();
var statearr_31282_33012 = state_31258__$1;
(statearr_31282_33012[(2)] = null);

(statearr_31282_33012[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31259 === (8))){
var inst_31240 = (state_31258[(7)]);
var state_31258__$1 = state_31258;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31258__$1,(11),out,inst_31240);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31283 = [null,null,null,null,null,null,null,null,null];
(statearr_31283[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31283[(1)] = (1));

return statearr_31283;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31258){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31258);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31287){var ex__28357__auto__ = e31287;
var statearr_31288_33023 = state_31258;
(statearr_31288_33023[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31258[(4)]))){
var statearr_31289_33026 = state_31258;
(statearr_31289_33026[(1)] = cljs.core.first((state_31258[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__33030 = state_31258;
state_31258 = G__33030;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31258){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31258);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31290 = f__29289__auto__();
(statearr_31290[(6)] = c__29288__auto___32977);

return statearr_31290;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__31292 = arguments.length;
switch (G__31292) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__29288__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31361){
var state_val_31362 = (state_31361[(1)]);
if((state_val_31362 === (7))){
var inst_31356 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
var statearr_31363_33059 = state_31361__$1;
(statearr_31363_33059[(2)] = inst_31356);

(statearr_31363_33059[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (20))){
var inst_31322 = (state_31361[(7)]);
var inst_31333 = (state_31361[(2)]);
var inst_31334 = cljs.core.next(inst_31322);
var inst_31308 = inst_31334;
var inst_31309 = null;
var inst_31310 = (0);
var inst_31311 = (0);
var state_31361__$1 = (function (){var statearr_31365 = state_31361;
(statearr_31365[(8)] = inst_31308);

(statearr_31365[(9)] = inst_31309);

(statearr_31365[(10)] = inst_31310);

(statearr_31365[(11)] = inst_31333);

(statearr_31365[(12)] = inst_31311);

return statearr_31365;
})();
var statearr_31367_33060 = state_31361__$1;
(statearr_31367_33060[(2)] = null);

(statearr_31367_33060[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (1))){
var state_31361__$1 = state_31361;
var statearr_31368_33061 = state_31361__$1;
(statearr_31368_33061[(2)] = null);

(statearr_31368_33061[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (4))){
var inst_31297 = (state_31361[(13)]);
var inst_31297__$1 = (state_31361[(2)]);
var inst_31298 = (inst_31297__$1 == null);
var state_31361__$1 = (function (){var statearr_31369 = state_31361;
(statearr_31369[(13)] = inst_31297__$1);

return statearr_31369;
})();
if(cljs.core.truth_(inst_31298)){
var statearr_31370_33071 = state_31361__$1;
(statearr_31370_33071[(1)] = (5));

} else {
var statearr_31371_33072 = state_31361__$1;
(statearr_31371_33072[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (15))){
var state_31361__$1 = state_31361;
var statearr_31375_33073 = state_31361__$1;
(statearr_31375_33073[(2)] = null);

(statearr_31375_33073[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (21))){
var state_31361__$1 = state_31361;
var statearr_31377_33074 = state_31361__$1;
(statearr_31377_33074[(2)] = null);

(statearr_31377_33074[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (13))){
var inst_31308 = (state_31361[(8)]);
var inst_31309 = (state_31361[(9)]);
var inst_31310 = (state_31361[(10)]);
var inst_31311 = (state_31361[(12)]);
var inst_31318 = (state_31361[(2)]);
var inst_31319 = (inst_31311 + (1));
var tmp31372 = inst_31308;
var tmp31373 = inst_31309;
var tmp31374 = inst_31310;
var inst_31308__$1 = tmp31372;
var inst_31309__$1 = tmp31373;
var inst_31310__$1 = tmp31374;
var inst_31311__$1 = inst_31319;
var state_31361__$1 = (function (){var statearr_31379 = state_31361;
(statearr_31379[(8)] = inst_31308__$1);

(statearr_31379[(9)] = inst_31309__$1);

(statearr_31379[(14)] = inst_31318);

(statearr_31379[(10)] = inst_31310__$1);

(statearr_31379[(12)] = inst_31311__$1);

return statearr_31379;
})();
var statearr_31380_33087 = state_31361__$1;
(statearr_31380_33087[(2)] = null);

(statearr_31380_33087[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (22))){
var state_31361__$1 = state_31361;
var statearr_31384_33088 = state_31361__$1;
(statearr_31384_33088[(2)] = null);

(statearr_31384_33088[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (6))){
var inst_31297 = (state_31361[(13)]);
var inst_31306 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_31297) : f.call(null,inst_31297));
var inst_31307 = cljs.core.seq(inst_31306);
var inst_31308 = inst_31307;
var inst_31309 = null;
var inst_31310 = (0);
var inst_31311 = (0);
var state_31361__$1 = (function (){var statearr_31385 = state_31361;
(statearr_31385[(8)] = inst_31308);

(statearr_31385[(9)] = inst_31309);

(statearr_31385[(10)] = inst_31310);

(statearr_31385[(12)] = inst_31311);

return statearr_31385;
})();
var statearr_31386_33115 = state_31361__$1;
(statearr_31386_33115[(2)] = null);

(statearr_31386_33115[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (17))){
var inst_31322 = (state_31361[(7)]);
var inst_31326 = cljs.core.chunk_first(inst_31322);
var inst_31327 = cljs.core.chunk_rest(inst_31322);
var inst_31328 = cljs.core.count(inst_31326);
var inst_31308 = inst_31327;
var inst_31309 = inst_31326;
var inst_31310 = inst_31328;
var inst_31311 = (0);
var state_31361__$1 = (function (){var statearr_31387 = state_31361;
(statearr_31387[(8)] = inst_31308);

(statearr_31387[(9)] = inst_31309);

(statearr_31387[(10)] = inst_31310);

(statearr_31387[(12)] = inst_31311);

return statearr_31387;
})();
var statearr_31388_33127 = state_31361__$1;
(statearr_31388_33127[(2)] = null);

(statearr_31388_33127[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (3))){
var inst_31358 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31361__$1,inst_31358);
} else {
if((state_val_31362 === (12))){
var inst_31345 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
var statearr_31397_33128 = state_31361__$1;
(statearr_31397_33128[(2)] = inst_31345);

(statearr_31397_33128[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (2))){
var state_31361__$1 = state_31361;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31361__$1,(4),in$);
} else {
if((state_val_31362 === (23))){
var inst_31354 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
var statearr_31400_33129 = state_31361__$1;
(statearr_31400_33129[(2)] = inst_31354);

(statearr_31400_33129[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (19))){
var inst_31337 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
var statearr_31401_33131 = state_31361__$1;
(statearr_31401_33131[(2)] = inst_31337);

(statearr_31401_33131[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (11))){
var inst_31308 = (state_31361[(8)]);
var inst_31322 = (state_31361[(7)]);
var inst_31322__$1 = cljs.core.seq(inst_31308);
var state_31361__$1 = (function (){var statearr_31405 = state_31361;
(statearr_31405[(7)] = inst_31322__$1);

return statearr_31405;
})();
if(inst_31322__$1){
var statearr_31406_33134 = state_31361__$1;
(statearr_31406_33134[(1)] = (14));

} else {
var statearr_31407_33135 = state_31361__$1;
(statearr_31407_33135[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (9))){
var inst_31347 = (state_31361[(2)]);
var inst_31349 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_31361__$1 = (function (){var statearr_31411 = state_31361;
(statearr_31411[(15)] = inst_31347);

return statearr_31411;
})();
if(cljs.core.truth_(inst_31349)){
var statearr_31412_33137 = state_31361__$1;
(statearr_31412_33137[(1)] = (21));

} else {
var statearr_31413_33138 = state_31361__$1;
(statearr_31413_33138[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (5))){
var inst_31300 = cljs.core.async.close_BANG_(out);
var state_31361__$1 = state_31361;
var statearr_31414_33140 = state_31361__$1;
(statearr_31414_33140[(2)] = inst_31300);

(statearr_31414_33140[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (14))){
var inst_31322 = (state_31361[(7)]);
var inst_31324 = cljs.core.chunked_seq_QMARK_(inst_31322);
var state_31361__$1 = state_31361;
if(inst_31324){
var statearr_31421_33143 = state_31361__$1;
(statearr_31421_33143[(1)] = (17));

} else {
var statearr_31422_33144 = state_31361__$1;
(statearr_31422_33144[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (16))){
var inst_31343 = (state_31361[(2)]);
var state_31361__$1 = state_31361;
var statearr_31423_33145 = state_31361__$1;
(statearr_31423_33145[(2)] = inst_31343);

(statearr_31423_33145[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31362 === (10))){
var inst_31309 = (state_31361[(9)]);
var inst_31311 = (state_31361[(12)]);
var inst_31316 = cljs.core._nth(inst_31309,inst_31311);
var state_31361__$1 = state_31361;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31361__$1,(13),out,inst_31316);
} else {
if((state_val_31362 === (18))){
var inst_31322 = (state_31361[(7)]);
var inst_31331 = cljs.core.first(inst_31322);
var state_31361__$1 = state_31361;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31361__$1,(20),out,inst_31331);
} else {
if((state_val_31362 === (8))){
var inst_31310 = (state_31361[(10)]);
var inst_31311 = (state_31361[(12)]);
var inst_31313 = (inst_31311 < inst_31310);
var inst_31314 = inst_31313;
var state_31361__$1 = state_31361;
if(cljs.core.truth_(inst_31314)){
var statearr_31431_33147 = state_31361__$1;
(statearr_31431_33147[(1)] = (10));

} else {
var statearr_31435_33148 = state_31361__$1;
(statearr_31435_33148[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____0 = (function (){
var statearr_31439 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31439[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__);

(statearr_31439[(1)] = (1));

return statearr_31439;
});
var cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____1 = (function (state_31361){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31361);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31440){var ex__28357__auto__ = e31440;
var statearr_31441_33150 = state_31361;
(statearr_31441_33150[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31361[(4)]))){
var statearr_31442_33152 = state_31361;
(statearr_31442_33152[(1)] = cljs.core.first((state_31361[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__33154 = state_31361;
state_31361 = G__33154;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__ = function(state_31361){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____1.call(this,state_31361);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__28354__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31450 = f__29289__auto__();
(statearr_31450[(6)] = c__29288__auto__);

return statearr_31450;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));

return c__29288__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__31455 = arguments.length;
switch (G__31455) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__31479 = arguments.length;
switch (G__31479) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__31484 = arguments.length;
switch (G__31484) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___33187 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31508){
var state_val_31509 = (state_31508[(1)]);
if((state_val_31509 === (7))){
var inst_31503 = (state_31508[(2)]);
var state_31508__$1 = state_31508;
var statearr_31510_33190 = state_31508__$1;
(statearr_31510_33190[(2)] = inst_31503);

(statearr_31510_33190[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (1))){
var inst_31485 = null;
var state_31508__$1 = (function (){var statearr_31514 = state_31508;
(statearr_31514[(7)] = inst_31485);

return statearr_31514;
})();
var statearr_31515_33191 = state_31508__$1;
(statearr_31515_33191[(2)] = null);

(statearr_31515_33191[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (4))){
var inst_31488 = (state_31508[(8)]);
var inst_31488__$1 = (state_31508[(2)]);
var inst_31489 = (inst_31488__$1 == null);
var inst_31490 = cljs.core.not(inst_31489);
var state_31508__$1 = (function (){var statearr_31516 = state_31508;
(statearr_31516[(8)] = inst_31488__$1);

return statearr_31516;
})();
if(inst_31490){
var statearr_31517_33199 = state_31508__$1;
(statearr_31517_33199[(1)] = (5));

} else {
var statearr_31518_33200 = state_31508__$1;
(statearr_31518_33200[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (6))){
var state_31508__$1 = state_31508;
var statearr_31519_33205 = state_31508__$1;
(statearr_31519_33205[(2)] = null);

(statearr_31519_33205[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (3))){
var inst_31505 = (state_31508[(2)]);
var inst_31506 = cljs.core.async.close_BANG_(out);
var state_31508__$1 = (function (){var statearr_31520 = state_31508;
(statearr_31520[(9)] = inst_31505);

return statearr_31520;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_31508__$1,inst_31506);
} else {
if((state_val_31509 === (2))){
var state_31508__$1 = state_31508;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31508__$1,(4),ch);
} else {
if((state_val_31509 === (11))){
var inst_31488 = (state_31508[(8)]);
var inst_31497 = (state_31508[(2)]);
var inst_31485 = inst_31488;
var state_31508__$1 = (function (){var statearr_31523 = state_31508;
(statearr_31523[(7)] = inst_31485);

(statearr_31523[(10)] = inst_31497);

return statearr_31523;
})();
var statearr_31524_33215 = state_31508__$1;
(statearr_31524_33215[(2)] = null);

(statearr_31524_33215[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (9))){
var inst_31488 = (state_31508[(8)]);
var state_31508__$1 = state_31508;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31508__$1,(11),out,inst_31488);
} else {
if((state_val_31509 === (5))){
var inst_31485 = (state_31508[(7)]);
var inst_31488 = (state_31508[(8)]);
var inst_31492 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_31488,inst_31485);
var state_31508__$1 = state_31508;
if(inst_31492){
var statearr_31537_33216 = state_31508__$1;
(statearr_31537_33216[(1)] = (8));

} else {
var statearr_31538_33217 = state_31508__$1;
(statearr_31538_33217[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (10))){
var inst_31500 = (state_31508[(2)]);
var state_31508__$1 = state_31508;
var statearr_31539_33218 = state_31508__$1;
(statearr_31539_33218[(2)] = inst_31500);

(statearr_31539_33218[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31509 === (8))){
var inst_31485 = (state_31508[(7)]);
var tmp31525 = inst_31485;
var inst_31485__$1 = tmp31525;
var state_31508__$1 = (function (){var statearr_31540 = state_31508;
(statearr_31540[(7)] = inst_31485__$1);

return statearr_31540;
})();
var statearr_31541_33225 = state_31508__$1;
(statearr_31541_33225[(2)] = null);

(statearr_31541_33225[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31555 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_31555[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31555[(1)] = (1));

return statearr_31555;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31508){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31508);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31557){var ex__28357__auto__ = e31557;
var statearr_31558_33227 = state_31508;
(statearr_31558_33227[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31508[(4)]))){
var statearr_31559_33228 = state_31508;
(statearr_31559_33228[(1)] = cljs.core.first((state_31508[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__33230 = state_31508;
state_31508 = G__33230;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31508){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31508);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31560 = f__29289__auto__();
(statearr_31560[(6)] = c__29288__auto___33187);

return statearr_31560;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__31562 = arguments.length;
switch (G__31562) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___33236 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31600){
var state_val_31601 = (state_31600[(1)]);
if((state_val_31601 === (7))){
var inst_31596 = (state_31600[(2)]);
var state_31600__$1 = state_31600;
var statearr_31602_33243 = state_31600__$1;
(statearr_31602_33243[(2)] = inst_31596);

(statearr_31602_33243[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (1))){
var inst_31563 = (new Array(n));
var inst_31564 = inst_31563;
var inst_31565 = (0);
var state_31600__$1 = (function (){var statearr_31603 = state_31600;
(statearr_31603[(7)] = inst_31565);

(statearr_31603[(8)] = inst_31564);

return statearr_31603;
})();
var statearr_31604_33247 = state_31600__$1;
(statearr_31604_33247[(2)] = null);

(statearr_31604_33247[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (4))){
var inst_31568 = (state_31600[(9)]);
var inst_31568__$1 = (state_31600[(2)]);
var inst_31569 = (inst_31568__$1 == null);
var inst_31570 = cljs.core.not(inst_31569);
var state_31600__$1 = (function (){var statearr_31606 = state_31600;
(statearr_31606[(9)] = inst_31568__$1);

return statearr_31606;
})();
if(inst_31570){
var statearr_31607_33249 = state_31600__$1;
(statearr_31607_33249[(1)] = (5));

} else {
var statearr_31609_33250 = state_31600__$1;
(statearr_31609_33250[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (15))){
var inst_31590 = (state_31600[(2)]);
var state_31600__$1 = state_31600;
var statearr_31610_33251 = state_31600__$1;
(statearr_31610_33251[(2)] = inst_31590);

(statearr_31610_33251[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (13))){
var state_31600__$1 = state_31600;
var statearr_31611_33252 = state_31600__$1;
(statearr_31611_33252[(2)] = null);

(statearr_31611_33252[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (6))){
var inst_31565 = (state_31600[(7)]);
var inst_31586 = (inst_31565 > (0));
var state_31600__$1 = state_31600;
if(cljs.core.truth_(inst_31586)){
var statearr_31612_33257 = state_31600__$1;
(statearr_31612_33257[(1)] = (12));

} else {
var statearr_31613_33258 = state_31600__$1;
(statearr_31613_33258[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (3))){
var inst_31598 = (state_31600[(2)]);
var state_31600__$1 = state_31600;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31600__$1,inst_31598);
} else {
if((state_val_31601 === (12))){
var inst_31564 = (state_31600[(8)]);
var inst_31588 = cljs.core.vec(inst_31564);
var state_31600__$1 = state_31600;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31600__$1,(15),out,inst_31588);
} else {
if((state_val_31601 === (2))){
var state_31600__$1 = state_31600;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31600__$1,(4),ch);
} else {
if((state_val_31601 === (11))){
var inst_31580 = (state_31600[(2)]);
var inst_31581 = (new Array(n));
var inst_31564 = inst_31581;
var inst_31565 = (0);
var state_31600__$1 = (function (){var statearr_31628 = state_31600;
(statearr_31628[(7)] = inst_31565);

(statearr_31628[(10)] = inst_31580);

(statearr_31628[(8)] = inst_31564);

return statearr_31628;
})();
var statearr_31629_33270 = state_31600__$1;
(statearr_31629_33270[(2)] = null);

(statearr_31629_33270[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (9))){
var inst_31564 = (state_31600[(8)]);
var inst_31578 = cljs.core.vec(inst_31564);
var state_31600__$1 = state_31600;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31600__$1,(11),out,inst_31578);
} else {
if((state_val_31601 === (5))){
var inst_31565 = (state_31600[(7)]);
var inst_31568 = (state_31600[(9)]);
var inst_31573 = (state_31600[(11)]);
var inst_31564 = (state_31600[(8)]);
var inst_31572 = (inst_31564[inst_31565] = inst_31568);
var inst_31573__$1 = (inst_31565 + (1));
var inst_31574 = (inst_31573__$1 < n);
var state_31600__$1 = (function (){var statearr_31633 = state_31600;
(statearr_31633[(12)] = inst_31572);

(statearr_31633[(11)] = inst_31573__$1);

return statearr_31633;
})();
if(cljs.core.truth_(inst_31574)){
var statearr_31634_33275 = state_31600__$1;
(statearr_31634_33275[(1)] = (8));

} else {
var statearr_31635_33277 = state_31600__$1;
(statearr_31635_33277[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (14))){
var inst_31593 = (state_31600[(2)]);
var inst_31594 = cljs.core.async.close_BANG_(out);
var state_31600__$1 = (function (){var statearr_31637 = state_31600;
(statearr_31637[(13)] = inst_31593);

return statearr_31637;
})();
var statearr_31638_33280 = state_31600__$1;
(statearr_31638_33280[(2)] = inst_31594);

(statearr_31638_33280[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (10))){
var inst_31584 = (state_31600[(2)]);
var state_31600__$1 = state_31600;
var statearr_31648_33283 = state_31600__$1;
(statearr_31648_33283[(2)] = inst_31584);

(statearr_31648_33283[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31601 === (8))){
var inst_31573 = (state_31600[(11)]);
var inst_31564 = (state_31600[(8)]);
var tmp31636 = inst_31564;
var inst_31564__$1 = tmp31636;
var inst_31565 = inst_31573;
var state_31600__$1 = (function (){var statearr_31649 = state_31600;
(statearr_31649[(7)] = inst_31565);

(statearr_31649[(8)] = inst_31564__$1);

return statearr_31649;
})();
var statearr_31650_33288 = state_31600__$1;
(statearr_31650_33288[(2)] = null);

(statearr_31650_33288[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31651 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31651[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31651[(1)] = (1));

return statearr_31651;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31600){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31600);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31652){var ex__28357__auto__ = e31652;
var statearr_31654_33289 = state_31600;
(statearr_31654_33289[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31600[(4)]))){
var statearr_31655_33295 = state_31600;
(statearr_31655_33295[(1)] = cljs.core.first((state_31600[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__33306 = state_31600;
state_31600 = G__33306;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31600){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31600);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31656 = f__29289__auto__();
(statearr_31656[(6)] = c__29288__auto___33236);

return statearr_31656;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__31658 = arguments.length;
switch (G__31658) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",cljs.core.str.cljs$core$IFn$_invoke$arity$1(arguments.length)].join('')));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__29288__auto___33310 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__29289__auto__ = (function (){var switch__28353__auto__ = (function (state_31705){
var state_val_31706 = (state_31705[(1)]);
if((state_val_31706 === (7))){
var inst_31701 = (state_31705[(2)]);
var state_31705__$1 = state_31705;
var statearr_31707_33318 = state_31705__$1;
(statearr_31707_33318[(2)] = inst_31701);

(statearr_31707_33318[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (1))){
var inst_31659 = [];
var inst_31660 = inst_31659;
var inst_31661 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_31705__$1 = (function (){var statearr_31709 = state_31705;
(statearr_31709[(7)] = inst_31661);

(statearr_31709[(8)] = inst_31660);

return statearr_31709;
})();
var statearr_31716_33323 = state_31705__$1;
(statearr_31716_33323[(2)] = null);

(statearr_31716_33323[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (4))){
var inst_31664 = (state_31705[(9)]);
var inst_31664__$1 = (state_31705[(2)]);
var inst_31665 = (inst_31664__$1 == null);
var inst_31666 = cljs.core.not(inst_31665);
var state_31705__$1 = (function (){var statearr_31718 = state_31705;
(statearr_31718[(9)] = inst_31664__$1);

return statearr_31718;
})();
if(inst_31666){
var statearr_31719_33324 = state_31705__$1;
(statearr_31719_33324[(1)] = (5));

} else {
var statearr_31720_33325 = state_31705__$1;
(statearr_31720_33325[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (15))){
var inst_31660 = (state_31705[(8)]);
var inst_31693 = cljs.core.vec(inst_31660);
var state_31705__$1 = state_31705;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31705__$1,(18),out,inst_31693);
} else {
if((state_val_31706 === (13))){
var inst_31688 = (state_31705[(2)]);
var state_31705__$1 = state_31705;
var statearr_31721_33332 = state_31705__$1;
(statearr_31721_33332[(2)] = inst_31688);

(statearr_31721_33332[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (6))){
var inst_31660 = (state_31705[(8)]);
var inst_31690 = inst_31660.length;
var inst_31691 = (inst_31690 > (0));
var state_31705__$1 = state_31705;
if(cljs.core.truth_(inst_31691)){
var statearr_31722_33336 = state_31705__$1;
(statearr_31722_33336[(1)] = (15));

} else {
var statearr_31723_33337 = state_31705__$1;
(statearr_31723_33337[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (17))){
var inst_31698 = (state_31705[(2)]);
var inst_31699 = cljs.core.async.close_BANG_(out);
var state_31705__$1 = (function (){var statearr_31724 = state_31705;
(statearr_31724[(10)] = inst_31698);

return statearr_31724;
})();
var statearr_31725_33341 = state_31705__$1;
(statearr_31725_33341[(2)] = inst_31699);

(statearr_31725_33341[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (3))){
var inst_31703 = (state_31705[(2)]);
var state_31705__$1 = state_31705;
return cljs.core.async.impl.ioc_helpers.return_chan(state_31705__$1,inst_31703);
} else {
if((state_val_31706 === (12))){
var inst_31660 = (state_31705[(8)]);
var inst_31679 = cljs.core.vec(inst_31660);
var state_31705__$1 = state_31705;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_31705__$1,(14),out,inst_31679);
} else {
if((state_val_31706 === (2))){
var state_31705__$1 = state_31705;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_31705__$1,(4),ch);
} else {
if((state_val_31706 === (11))){
var inst_31668 = (state_31705[(11)]);
var inst_31664 = (state_31705[(9)]);
var inst_31660 = (state_31705[(8)]);
var inst_31676 = inst_31660.push(inst_31664);
var tmp31726 = inst_31660;
var inst_31660__$1 = tmp31726;
var inst_31661 = inst_31668;
var state_31705__$1 = (function (){var statearr_31727 = state_31705;
(statearr_31727[(7)] = inst_31661);

(statearr_31727[(12)] = inst_31676);

(statearr_31727[(8)] = inst_31660__$1);

return statearr_31727;
})();
var statearr_31744_33352 = state_31705__$1;
(statearr_31744_33352[(2)] = null);

(statearr_31744_33352[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (9))){
var inst_31661 = (state_31705[(7)]);
var inst_31672 = cljs.core.keyword_identical_QMARK_(inst_31661,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_31705__$1 = state_31705;
var statearr_31745_33357 = state_31705__$1;
(statearr_31745_33357[(2)] = inst_31672);

(statearr_31745_33357[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (5))){
var inst_31668 = (state_31705[(11)]);
var inst_31664 = (state_31705[(9)]);
var inst_31669 = (state_31705[(13)]);
var inst_31661 = (state_31705[(7)]);
var inst_31668__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_31664) : f.call(null,inst_31664));
var inst_31669__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_31668__$1,inst_31661);
var state_31705__$1 = (function (){var statearr_31747 = state_31705;
(statearr_31747[(11)] = inst_31668__$1);

(statearr_31747[(13)] = inst_31669__$1);

return statearr_31747;
})();
if(inst_31669__$1){
var statearr_31748_33372 = state_31705__$1;
(statearr_31748_33372[(1)] = (8));

} else {
var statearr_31749_33374 = state_31705__$1;
(statearr_31749_33374[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (14))){
var inst_31668 = (state_31705[(11)]);
var inst_31664 = (state_31705[(9)]);
var inst_31681 = (state_31705[(2)]);
var inst_31682 = [];
var inst_31683 = inst_31682.push(inst_31664);
var inst_31660 = inst_31682;
var inst_31661 = inst_31668;
var state_31705__$1 = (function (){var statearr_31750 = state_31705;
(statearr_31750[(7)] = inst_31661);

(statearr_31750[(14)] = inst_31681);

(statearr_31750[(8)] = inst_31660);

(statearr_31750[(15)] = inst_31683);

return statearr_31750;
})();
var statearr_31760_33389 = state_31705__$1;
(statearr_31760_33389[(2)] = null);

(statearr_31760_33389[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (16))){
var state_31705__$1 = state_31705;
var statearr_31761_33393 = state_31705__$1;
(statearr_31761_33393[(2)] = null);

(statearr_31761_33393[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (10))){
var inst_31674 = (state_31705[(2)]);
var state_31705__$1 = state_31705;
if(cljs.core.truth_(inst_31674)){
var statearr_31762_33394 = state_31705__$1;
(statearr_31762_33394[(1)] = (11));

} else {
var statearr_31763_33395 = state_31705__$1;
(statearr_31763_33395[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (18))){
var inst_31695 = (state_31705[(2)]);
var state_31705__$1 = state_31705;
var statearr_31764_33398 = state_31705__$1;
(statearr_31764_33398[(2)] = inst_31695);

(statearr_31764_33398[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_31706 === (8))){
var inst_31669 = (state_31705[(13)]);
var state_31705__$1 = state_31705;
var statearr_31765_33399 = state_31705__$1;
(statearr_31765_33399[(2)] = inst_31669);

(statearr_31765_33399[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__28354__auto__ = null;
var cljs$core$async$state_machine__28354__auto____0 = (function (){
var statearr_31766 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_31766[(0)] = cljs$core$async$state_machine__28354__auto__);

(statearr_31766[(1)] = (1));

return statearr_31766;
});
var cljs$core$async$state_machine__28354__auto____1 = (function (state_31705){
while(true){
var ret_value__28355__auto__ = (function (){try{while(true){
var result__28356__auto__ = switch__28353__auto__(state_31705);
if(cljs.core.keyword_identical_QMARK_(result__28356__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__28356__auto__;
}
break;
}
}catch (e31769){var ex__28357__auto__ = e31769;
var statearr_31770_33404 = state_31705;
(statearr_31770_33404[(2)] = ex__28357__auto__);


if(cljs.core.seq((state_31705[(4)]))){
var statearr_31772_33405 = state_31705;
(statearr_31772_33405[(1)] = cljs.core.first((state_31705[(4)])));

} else {
throw ex__28357__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__28355__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__33406 = state_31705;
state_31705 = G__33406;
continue;
} else {
return ret_value__28355__auto__;
}
break;
}
});
cljs$core$async$state_machine__28354__auto__ = function(state_31705){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__28354__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__28354__auto____1.call(this,state_31705);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__28354__auto____0;
cljs$core$async$state_machine__28354__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__28354__auto____1;
return cljs$core$async$state_machine__28354__auto__;
})()
})();
var state__29290__auto__ = (function (){var statearr_31774 = f__29289__auto__();
(statearr_31774[(6)] = c__29288__auto___33310);

return statearr_31774;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__29290__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map

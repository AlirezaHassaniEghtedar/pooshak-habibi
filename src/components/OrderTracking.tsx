"use client"
import {useEffect,useState} from "react"
import Link from "next/link"
import {useSearchParams,useRouter} from 'next/navigation'
import {orderNumber} from '@/app/account/model'
import {OrderInfo} from '@/app/account/OrderList'
import {readOrders,type Order} from '@/lib/orders'
import {getProduct} from '@/lib/catalog'
import {fa,toman} from '@/lib/format'
import {Field,Button,Notice} from './ui'
export function OrderTimeline(){return <ol className="account-progress" aria-label="مراحل سفارش نمایشی"><li aria-current="step">سفارش ثبت شد</li><li>آماده‌سازی</li><li>ارسال</li><li>تحویل</li></ol>}
export default function OrderTracking({inside=false}:{inside?:boolean}){
 const router=useRouter(),id=orderNumber(useSearchParams().get('id')??'')
 const [orders,setOrders]=useState<Order[]>(),[error,setError]=useState('')
 useEffect(()=>{function sync(){setOrders(readOrders())}sync();window.addEventListener("storage",sync);return ()=>window.removeEventListener("storage",sync)},[])
 useEffect(()=>setError(''),[id])
 const order=orders?.find(o=>o.id===id)
 const valid=(v:string)=>/^HB-\d{10,16}$/.test(v)
 return <div className="stack tracking">
 <p className="muted">با شمارهٔ سفارش، رسید آزمایشی را فقط در همین مرورگر پیدا کنید. شمارهٔ تلفن در رسید ذخیره نمی‌شود.</p>
 <form className="stack account-form" noValidate onSubmit={e=>{e.preventDefault();const next=orderNumber(String(new FormData(e.currentTarget).get("id")))
 if(!valid(next)){setError("شمارهٔ سفارش را از روی رسید وارد کنید.");e.currentTarget.querySelector('input')?.focus();return}
 setError('');router.replace((inside?"/account/tracking":"/track")+"?id="+next,{scroll:false})}}>
 <Field key={id} name="id" label="شماره سفارش" dir="ltr" placeholder="HB-0000000000000" maxLength={25} autoComplete="off" defaultValue={valid(id)?id:""} required error={error} onChange={()=>setError("")}/>
 <div className="row"><Button type="submit">پیگیری سفارش</Button>{inside&&<Link className="text-link" href="/account/orders">فهرست سفارش‌ها</Link>}</div></form>
 <div aria-live="polite">{!error&&id&&(orders===undefined?<p>در حال بازیابی…</p>:order?<section className="stack">
 <h2>وضعیت سفارش آزمایشی</h2><OrderInfo order={order}/><OrderTimeline/>
 <ul>{order.lines.map((l,i)=><li className="spread account-entry" key={i}><span>{"name" in l?l.name:getProduct(l.slug)?.name??l.slug} · {l.color} · <bdi>{l.size}</bdi></span><span>{fa(l.qty)} عدد</span></li>)}</ul>
 <strong>مبلغ کل با ارسال · {toman(order.total)}</strong>
 {inside&&<Link className="text-link" href={"/account/orders/"+id}>جزئیات سفارش</Link>}
 </section>:<Notice tone="error">این شماره در سفارش‌های این مرورگر پیدا نشد.</Notice>)}</div>
 </div>
}

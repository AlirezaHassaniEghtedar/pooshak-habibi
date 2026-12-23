import { Suspense } from 'react'
import OrderTracking from '@/components/OrderTracking'
import {Breadcrumbs} from '@/components/ui'
import '../account/account.css'
export const metadata={title:"پیگیری سفارش",alternates:{canonical:"/track"}}
export default function Track(){return <div className="wrap page account stack" style={{maxWidth:760}}><Breadcrumbs title="پیگیری سفارش"/><h1>پیگیری سفارش</h1><Suspense fallback={<p role="status">در حال بارگذاری…</p>}><OrderTracking/></Suspense></div>}

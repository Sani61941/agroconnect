import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function PriceChart({ data, height = 220 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3F7D45" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#3F7D45" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#D8DFD1" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#727C72' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#727C72' }} axisLine={false} tickLine={false} width={44} />
        <Tooltip
          contentStyle={{ background: '#FFF9E9', border: '1px solid #D8DFD1', borderRadius: 12, fontSize: 13 }}
          labelStyle={{ color: '#536157' }}
          formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Price']}
        />
        <Area type="monotone" dataKey="price" stroke="#245C3A" strokeWidth={2.5} fill="url(#priceFill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

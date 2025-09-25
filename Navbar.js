import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className='bg-blue-600 text-white p-4 flex justify-between'>
      <Link href='/' className='font-bold'>Playdate Gear</Link>
      <div className='space-x-4'>
        <Link href='/products'>Products</Link>
        <Link href='/blog/playdate-gear-basics'>Blog</Link>
      </div>
    </nav>
  )
}
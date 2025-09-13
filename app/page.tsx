'use client'
import styles from './page.module.css'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Hello() {
  const [message, setMessage] = useState<string>()

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/hello')
      const { message } = await res.json()
      setMessage(message)
    }
    fetchData()
  }, [])

  return (
    <div>
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.text}>Here is the response to your API call:</p>
          <h1 className={styles.heading}>
            {!message ? 'Loading...' : message}
          </h1>
          <Link href="/api/hello" className={styles.link} prefetch={false}>
            View the API call
          </Link>
        </div>
      </section>
    </div>
  )
}

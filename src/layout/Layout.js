import dynamic from 'next/dynamic'
import React, { useEffect, useState } from 'react'

import Dock from '../components/Dock/Dock'
import Footer from '../components/Footer/Footer'
import Header from '../components/Header/Header'
import Thread from '../components/Thread/Thread'
import { sections } from '../constants/constants'
import { useActiveSection } from '../hooks/useActiveSection'
import { Main, Page, SkipLink } from './LayoutStyles'

// The palette loads when the visitor opens it for the first time.
const Palette = dynamic(() => import('../components/Palette/Palette'), { ssr: false })

export const Layout = ({children}) => {
  const active = useActiveSection(sections)
  const [searching, setSearching] = useState(false)
  const search = () => setSearching(true)

  useEffect(() => {
    const onKeyDown = (event) => {
      const shortcut = (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k'
      if (!shortcut || event.target.closest('input, select, textarea')) return
      event.preventDefault()
      setSearching(true)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <Page>
     <SkipLink href="#content">Skip to content</SkipLink>
     <Header active={active} onSearch={search}/>
     <Main id="content">
       {children}
       <Thread/>
     </Main>
     <Footer/>
     <Dock active={active} onSearch={search}/>
     {searching && <Palette onClose={() => setSearching(false)}/>}
    </Page>
  )
}

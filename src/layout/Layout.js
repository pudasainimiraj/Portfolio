import React from 'react'

import Dock from '../components/Dock/Dock'
import Footer from '../components/Footer/Footer'
import Header from '../components/Header/Header'
import { useActiveSection } from '../hooks/useActiveSection'
import { Main, Page } from './LayoutStyles'

export const Layout = ({children}) => {
  const active = useActiveSection()

  return (
    <Page>
     <Header active={active}/>
     <Main>{children}</Main>
     <Footer/>
     <Dock active={active}/>
    </Page>
  )
}

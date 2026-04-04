import React from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { Outlet, useNavigation } from 'react-router-dom'
import { Loading } from './Loading'

export const Applayouts = () => {

    const navigation = useNavigation();

    return (
        <>
            <Header />

            {navigation.state === "loading" ? <Loading /> : <Outlet />}
            <Footer />
        </>
    )
}



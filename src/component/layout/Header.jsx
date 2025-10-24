import React from 'react'
import { Link } from 'react-router-dom'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

const Header = () => {
  return (
   <>
     <Menubar className={"border-none justify-center gap-x-32"}>
      <MenubarMenu>
       <Link to={"/"}>
        <MenubarTrigger>Home</MenubarTrigger>
       </Link>
        
       <Link to={'/singup'}>
        <MenubarTrigger>SingUp</MenubarTrigger>
       </Link>
        
       <Link to={'/login'}>
        <MenubarTrigger>Login</MenubarTrigger>
       </Link>
       
          
      </MenubarMenu>
    </Menubar>
  
    </>
  )
}

export default Header
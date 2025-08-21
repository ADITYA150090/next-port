import React from 'react'
import WrapButton from '../ui/wrap-button'
import { Folder } from 'lucide-react'

const NavPart2 = () => {
  return (
    <div>

     <WrapButton className="mt-4" href="https://www.adityadhawle.dev/en/" >
            <Folder  />
            My Blogs
     </WrapButton>


    </div>
  )
}

export default NavPart2

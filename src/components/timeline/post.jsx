import { VerifiedUser } from '@mui/icons-material'
import { ChatBubbleOutline, FavoriteBorder, PublishOutlined, Repeat, } from '@mui/icons-material'
import { Avatar } from '@mui/material'
import React from 'react'

function post() {
  return (
    <div className='post'>
        <div className='post_avatar'>
            <Avatar />
        </div>
        <div className='post_body'>
        <div className='post_header'>
            <div className='post_headerSpecial' >
                <h3>Nissho Code</h3>
                <span className='post_headerSpecial'>
                   <VerifiedUser className='post_badge' />
                   @nissho_code
                </span>
            </div>
         <div className='post_headerDescription'>
            <p>Reactなう。</p>
        </div>
        <img src="https://picsum.photos/400" />
        <div className='post_footer'>
            <ChatBubbleOutline fontSize='small' />
            <Repeat fontSize='small' />
            <FavoriteBorder fontSize='small' />
            <PublishOutlined fontSize='small' />
        </div>
    </div>
    </div>
    </div>
  )
}

export default post
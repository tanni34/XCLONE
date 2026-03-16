import {
    TwitterTimelineEmbed,
    TwitterShareButton,
    TwitterFollowButton,
    TwitterHashtagButton,
    TwitterMentionButton,
    TwitterTweetEmbed,
    TwitterMomentShare,
    TwitterDMButton,
    TwitterVideoEmbed,
    TwitterOnAirButton
} from 'react-twitter-embed';
import { Search } from '@mui/icons-material'
import React from 'react'

function Widgets() {
  return (
    <div className='widgets'>
        <div className='widgets_input'>
            <Search className='widgets_searchIcon' />
            <input placeholder='キ－ウ－ド' type='text' />
        </div>
        <div className='widgets_widgetContainer'>
            <h2>いまどうしてる？</h2>
            <TwitterTweetEmbed tweetId={'1716358192198975961'} />
        </div>
    </div>
  )
}

export default Widgets
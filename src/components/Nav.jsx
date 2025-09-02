import React, { useState } from 'react'

import Vector from '../images/Vector.png'
import Popup from './Popup'
import PopupTwo from './PopupTwo'
import { Link } from 'react-router-dom'


const Nav = () => {
    const [showLogin, setShowLogin] = useState(false);
	const [showPopupTwo, setShowPopupTwo] = useState(false);
	return (
		<div className='nav container'>
			<div className='left'>
				<img src={Vector} alt='Startico logo' />
				Startico
			</div>
			<div className='center'>
				<ul>
					<li>
						<Link to='/our-story'>OurStory</Link>
					</li>
					<li>
						<Link to='/blog'>Blog</Link>
					</li>
					<li>
						<Link to='/contact'>Contact</Link>
					</li>
					<li>
						<Link to='/pricing'>Pricing</Link>
					</li>
				</ul>
			</div>
			<div className='right'>
				<button className='log' onClick={() => setShowLogin(true)}>
					Login
				</button>
				<button className='log2' onClick={() => setShowPopupTwo(true)}>
					Try for free
				</button>
			</div>
			{showLogin && <Popup onClose={() => setShowLogin(false)} />}
			{showPopupTwo && <PopupTwo onClose={() => setShowLogin(false)} />}
		</div>
	)
}

export default Nav

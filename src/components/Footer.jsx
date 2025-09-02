import React from 'react'
import Vector from '../images/Vector.png'
import frameci from '../images/frameci.png'  

const Footer = () => {
  return (
		<div className='footer container'>
			<div className='footer__text'>
				<div className='footer__logo'>
					<img src={Vector} alt='' /> <p>Startico</p>
				</div>
				<div className='nav'>
					<div className='footer__info'>
						<p>Address:</p>
						<p>
							Level 1, <br /> 12 Nikola Tesla street <br /> Niš <br /> Serbia
						</p>
						<br />
						<p>Contact:</p>
						<p>1800 123 4567</p>
						<p>1800 123 4567</p>
					</div>
					<div className='footer__info'>
						<p>Pages</p>
						<ul>
							<li>home v1</li>
							<li>home v2</li>
							<li>home v3</li>
							<li>about v1</li>
							<li>about v2</li>
							<li>about v3</li>
							<li>contact v1</li>
							<li>contact v2</li>
							<li>contact v3</li>
							<li>Blog</li>
							<li>Pricing</li>
							<li>Log in</li>
							<li>Sign up</li>
						</ul>
					</div>
					<div className='footer__info'>
						<p>CMS pages</p>
						<p>Blog Post</p>
						<p>Blog Categories</p>
					</div>
					<div className='footer__info'>
						<p>Utility pages</p>
						<p>Style guide</p>
						<p>Licenses</p>
						<p>Changelog</p>
						<p>404</p>
						<p>Password</p>
					</div>
				</div>
			</div>
			<hr />
			<div className='foterb'>
				<div>
					<p>© Startico by Minima Square Powered by Webflow</p>
				</div>
				<div>
					<img src={frameci} alt='#' />
				</div>
			</div>
		</div>
	)
}

export default Footer
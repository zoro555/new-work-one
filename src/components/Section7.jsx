import React from 'react'
import bum from '../images/bum.png'
import ket from '../images/ket.png'
import sevket from '../images/sevket.png'
const Section7 = () => {
  return (
		<div className='section7 container'>
			<div className='sec7__text'>
				<p>Pricing</p>
				<h3>Pricing plans</h3>
				<p>Suspendisse mattis porttitor gravida et malesuada fames.</p>
			</div>
			<div className='all_card'>
				<div className='sec7__cards'>
					<img src={bum} alt='#' className='topik' />
					<div className='sec7__card'>
						<p>Basic plan</p>
						<p>$19 /mo</p>
						<p>or $199 yearly</p>
						<p>Includes:</p>
						<ul>
							<li>
								
								<img src={ket} alt='#' />
								Vestibulum posuere odio
							</li>
							<li>
								
								<img src={ket} alt='#' />
								Id purus maximus condimentum
							</li>
							<li>
								
								<img src={ket} alt='#' />
								Vel convallis nibh duis
							</li>
						</ul>
						<button>Get started</button>
					</div>
				</div>

				<div className='sec7__cards'>
					<img src={bum} alt='#' className='topik' />
					<div className='sec7__card'>
						<p>Basic plan</p>
						<p>$29 /mo</p>
						<p>or $299 yearly</p>
						<p>Includes:</p>
						<ul>
							<li>
								
								<img src={sevket} alt='#' />
								Maximus condimentum turpis
							</li>
							<li>
								
								<img src={sevket} alt='#' />
								Vivamus ante dolor
							</li>
							<li>
								
								<img src={sevket} alt='#' />
								Nullam faucibus dictum accumsan
							</li>
							<li>
								
								<img src={sevket} alt='#' />
								Purus in convallis pharetra
							</li>
						</ul>
						<button>Get started</button>
					</div>
				</div>

				<div className='sec7__cards'>
					<img src={bum} alt='#' className='topik' />
					<div className='sec7__card'>
						<p>Basic plan</p>
						<p>$49 /mo</p>
						<p>or $199 yearly</p>
						<p>Includes:</p>
						<ul>
							<li>
								
								<img src={ket} alt='#' />
								Phasellus finibus lectus
							</li>
							<li>
								
								<img src={ket} alt='#' />
								At blandit mollis maecenas
							</li>
							<li>
								
								<img src={ket} alt='#' />
								Nec ultrices lectus eune
							</li>
							<li>
								
								<img src={ket} alt='#' />
								Mattis facilisis lacus aliquet
							</li>
							<li>
								
								<img src={ket} alt='#' />
								Am condimentum cursus
							</li>
						</ul>
						<button>Get started</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Section7
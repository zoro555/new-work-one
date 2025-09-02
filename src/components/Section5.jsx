import React from 'react'
import close from '../images/close.png'
import time from '../images/time.png'
import sexan from '../images/sexan.png'
import headik from '../images/headik.png'
const Section5 = () => {
  return (
		<div className='section5 container'>
			<div className='sec5'>
				<div className='sec5__text'>
					<h6>Efficient</h6>
					<h3>Straight to the point</h3>
					<p>
						Vivamus ante dolor, condimentum eget dignissim vitae, <br />{' '}
						malesuada sed urna. Aenean consequat risus tortor, quis porta.
					</p>
				</div>
				<div className='sec5__time'>
					<div className='sec5__time1'>
						<img src={close} alt='close' />
						<h5>No meetings</h5>
						<p>
							Porta non eros. Ut finibus viverra neque, sed vestibulum tellus
							volutpat ac cras at massa.
						</p>
						<div className='sec5_btn'>
							<button>Get started</button>
							<p>Try for free </p>
						</div>
					</div>
					<div className='sec5__time1'>
						<img src={time} alt='time' />
						<h5>24/7 customer support</h5>
						<p>
							Praesent consequat erat in orci lobortis, in accumsan orci
							vestibulum nam et dictum.
						</p>
					</div>
				</div>
			</div>
			<div className='sec5__time2'>
				<div className='sec5__time2__text'>
					<p>74% <br />
					Increased in productivity</p>
					<img src={headik} alt='' />
				</div>
				<div>
					<img src={sexan} alt='sexan' className='sexan' />
				</div>
			</div>


		</div>
	)
}

export default Section5
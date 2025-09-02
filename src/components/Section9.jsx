import React from 'react'
import mat from '../images/mat.png'

const Section9 = () => {
  return (
		<div className='section9 container'>
            <div className='sec9_text'>
                
			<div>
				<img src={mat} alt='' />
			</div>
			<div>
				<h2>Stay up to date with the latest news <br /> from the Startup world!</h2>
				<p>
					Etiam volutpat ligula nec orci egestas, at porta massa tempor. Proin
					rutrum, purus <br /> in convallis pharetra, risus leo sagittis.
				</p>
				<div className='sec9__input'>
					<input type='email' placeholder='Enter your email' />
					<button>Subscribe</button>
				</div>
				<p>
					By clicking Subscribe you're confirming that you agree with our Terms
					and Conditions.
				</p>
            </div>
			</div>
		</div>
	)
}

export default Section9
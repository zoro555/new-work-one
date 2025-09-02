import React from 'react'
import xarn from '../images/xarn.png'
import littel from '../images/littel.png'
import aliq from'../images/aliq.png'

const Section3 = () => {
  return (
		<div className='section3 container'>
			<div className='left3'>
				<img src={xarn} alt='#' />
				<div className='end3'>
					<p className='end3-p'>
						86% <br />
						Increased in sales
					</p>
					<img src={littel} alt='#' className='littel' />
				</div>
			</div>
			<div className='right3'>
			<div className='aliq'>
				<img src={aliq} alt="" />
			</div>
				<p className='speed'>Speed</p>
				<h4>Faster than ever before</h4>
				<p className='text3'>
					Morbi tristique cursus diam, at viverra felis malesuada eu. Duis
					iaculis velit ac urna fermentum interdum. Ut auctor vitae nisi eget
					varius. Phasellus rutrum pellentesque lectus pulvinar dapibus aenean
					dui justro, tempus sed oido.
				</p>
				<div className='btn3_p'>
					<button>Get started</button>
					<p>Try for free</p>
				</div>
			</div>


		</div>
	)
}

export default Section3
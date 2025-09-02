import React from 'react'
import bigimg from "../images/IMAGE2.png"

const Section2 = () => {
  return (
		<div className='section2 container'>
			<button className='sec2_btn'>Watch Introduction</button>
			<div className='end'></div>
			<div className='end1'></div>
			<div className='big_img'>
				<img src={bigimg} alt='#' />
			</div>

			
		</div>
	)
}

export default Section2
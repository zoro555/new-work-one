import React from 'react'
import image1 from "../images/imgkox.png"
import image2 from "../images/imgkox2.png"
import img1 from "../images/imgcer.png"
import img01 from "../images/img01.png"



const Section = () => {
  return (
		<div className='section container'>
			<div className='sec__images'>
				<div className='sec__images_left'>
					<img src={image1} alt='#' className='left' />
				</div>
				<div className='sec__images_right'>
					<img src={image2} alt='#' className='right' />
				</div>
			<div className='sec__images_left'>
				<img src={img1} alt='#' className='left1' />
			</div>
			</div>
			<h1>
				Head start your business <br /> today!
			</h1>
			<h6>
				Consectetur adipiscing elit. Integer sagittis quam magna, quis
				sollicitudin <br /> lorem ornare ut. Nulla et scelerisque mauris.
			</h6>
			<div className='section__button'>
				<button>Get started</button>
				<p>Try for free + </p>
			</div>
			<div className='section__images'>
				<img src={img01} alt="#"  className='img_cent'/>
			</div>
		</div>
	)
}

export default Section
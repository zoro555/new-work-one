import React from 'react'
import vandak from '../images/vandak.png'
import klor from '../images/klor.png'
import gund from '../images/gund.png'
import burg from '../images/burg.png'

const Section4 = () => {
  return (
		<div className='section4 container'>
			<div className='sec4'>
				<img src={vandak} alt='#' className='vandak' />
			</div>
			<div className='verev'>
				<h3>
					Building your very own Startup has <br />
					never been simpler
				</h3>
				<p>
					Aenean dui justo, tempus sed odio ut, convallis accumsan nunc.
					Phasellus mauris sem, porta eu turpis vel, maximus condimentum turpis.
				</p>
			</div>
			<div className='card'>
				<div>
					<img src={klor} alt='#' />

					<h4>Better results</h4>
					<p>
						Vestibulum posuere odio id purus maximus, vel condimentum nunc
						tincidunt. Duis sit amet vulputa.
					</p>
				</div>
				<div>
					<img src={gund} alt='#' />

					<h4>Less paper work</h4>
					<p>
						Duis convallis eros eu dolor posuere, sit amet mollis turpis
						elementum. Aliquam ut sapien enim.
					</p>
				</div>
				<div>
					<img src={burg} alt='#' />

					<h4>More profit</h4>
					<p>
						Donec tincidunt est pellentesque, ullamcorper quam sed, aliquam
						eros. Proin finibus luctus nisi.
					</p>
				</div>
			</div>
			<div className='sec4_btn'>
				<button>Get started</button>
				<p>Try for free</p>
			</div>

			
		</div>
	)
}

export default Section4
import { useState } from 'react'
import { Cite } from "@citation-js/core";
import "@citation-js/plugin-bibtex";
import "@citation-js/plugin-ris";
import "@citation-js/plugin-csl";
import Divider from './components/ui/Divider'
import avatar from "./assets/logo.svg"
import hust_logo from "./assets/HUST_logo.png"
import igr_logo from "./assets/IGR_logo.jpg"
import ib_logo from "./assets/IB_logo.jpg"

function App() {
	const [count, setCount] = useState(0)
	const citation = new Cite(
`
TY  - JOUR
TI  - The genetic profile of a neurofibromatosis type 1 Vietnamese patient with complicated pheochromocytomas and colorectal tumors
AU  - Le, Ha Thanh Tran
AU  - Tran, Hai Thi
AU  - Nguyen, Linh Khanh
AU  - Doan, Lap Tien
AU  - La, Quyet Ngoc Kieu
AU  - Nguyen-Huu, Thu Hong
AU  - Nguyen, Ha Hai
PY  - 2025
JO  - Exploration of Neuroscience
VL  - 4
SP  - 1006102
DO  - 10.37349/en.2025.1006102
UR  - https://www.explorationpub.com/Journals/en/Article/1006102
AB  - Neurofibromatosis type 1 (NF1) is a hereditary, autosomal dominant condition marked by the development of tumors along the nervous system due to uncontrolled cell proliferation. The current case reports a 31-year-old male patient diagnosed with NF1 with the involvement of bilateral pheochromocytomas and colonic inflammatory polyps/leiomyoma. A genetic profile was explored through whole-exome sequencing to identify pathogenic variants, and segregation analysis was subsequently performed in the patient's family. Sequencing analysis revealed a novel heterozygous frameshift variant, NF1 c.7301dupA (p.S2435Efs*11), which was identified as the pathogenic variant in the patient. Additionally, two identified variants, PMS2 c.2T>C (p.M1T) and MUTYH c.850-2A>G, may be associated with colonic tumor conditions in the patient. These findings provide insights into the molecular etiology underlying this rare presentation of multiple tumors in a Vietnamese male and may contribute to improved treatment planning and patient management.
ER  - 	
`
	)
	return (
		<div
			className='App'
			style={{
				width: "100%",
				minHeight: "100vh",
				display: "grid",
				gridTemplateColumns: "25% 75%",
				gridTemplateAreas: "'left right'",
				boxSizing: "border-box",
				padding: "25px 25px"
			}}
		>
			{/* 
				>>>>>>>>>> >>>>>>>>>> >>>>>>>>>> >>>>>>>>>> >>>>>>>>>>
										LEFT
				<<<<<<<<<< <<<<<<<<<< <<<<<<<<<< <<<<<<<<<< <<<<<<<<<<
			*/}
			<div
				style={{
					display: 'flex', flexDirection: 'column', gap: "20px",
					width: '100%',
					gridArea: 'left',
					display: "flex",
					boxSizing: "border-box",
					alignItems: "center",
					// border: "1px solid #E2E8F0", borderRadius: "10px",
					padding: "25px 25px"
				}}
			>
				<img src={avatar} alt="Avatar" width={250} style={{border: "1px solid #E2E8F0", borderRadius: "50%"}}/>
				<div
					style={{
						display: "flex",
						flexDirection: 'column',
						justifyContent: "center",
						alignItems: "start",
						gap: 8,
						width: "100%"
					}}					
				>
					<span
						style={{
							fontSize: "20px",
							fontWeight: "400",
							color: "#444444",
							fontFamily: "Be-Vietnam-Pro-Bold-google-fonts"
						}}
					>
						Lã Kiều Ngọc Quyết
					</span>
					<span
						style={{
							fontSize: "15px",
							fontWeight: "400",
							color: "#555",
						}}				
					>
						La Kieu Ngoc Quyet - he/him
					</span>
				</div>
				<Divider/>
				<div
					style={{
						display: 'flex', flexDirection: 'column', gap: "15px",	
						alignItems: "start",	
						fontSize: '13px',
						width: "100%"				
					}}
				>
					<span
						style={{
							fontWeight: "400",
							color: "#555",
							display: "flex",
							flexDirection: 'row',
							alignItems: "center",
							gap: '10px',
							width: "100%",
							justifyContent: "start"
						}}					
					>
						<svg style={{ flexShrink: 0 }} width="23px" height="23px" viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" fill="none"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path stroke="#555" stroke-linejoin="round" stroke-width="12" d="M22 57.265V142c0 5.523 4.477 10 10 10h24V95.056l40 30.278 40-30.278V152h24c5.523 0 10-4.477 10-10V57.265c0-13.233-15.15-20.746-25.684-12.736L96 81.265 47.684 44.53C37.15 36.519 22 44.032 22 57.265Z"></path></g></svg>
						<a
							onMouseEnter={(e) => {
								e.currentTarget.style.textDecoration = "underline";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.textDecoration = "none";
							}}
							href="mailto:quyetlakn@gmail.com"
							style={{
								color: "inherit",
								textDecoration: "none",
								padding: 0,
								margin: 0,
							}}
						>
							quyetlakn@gmail.com
						</a>				
					</span>
					<span
						style={{
							fontWeight: "400",
							color: "#555",
							display: "flex",
							flexDirection: 'row',
							alignItems: "center",
							gap: '10px',
							width: "100%",
							justifyContent: "start"
						}}				
					>
						<svg style={{ flexShrink: 0 }} width="23px" height="23px" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#555" fill-rule="evenodd" d="M8 1C4.133 1 1 4.13 1 7.993c0 3.09 2.006 5.71 4.787 6.635.35.064.478-.152.478-.337 0-.166-.006-.606-.01-1.19-1.947.423-2.357-.937-2.357-.937-.319-.808-.778-1.023-.778-1.023-.635-.434.048-.425.048-.425.703.05 1.073.72 1.073.72.624 1.07 1.638.76 2.037.582.063-.452.244-.76.444-.935-1.554-.176-3.188-.776-3.188-3.456 0-.763.273-1.388.72-1.876-.072-.177-.312-.888.07-1.85 0 0 .586-.189 1.924.716A6.711 6.711 0 018 4.381c.595.003 1.194.08 1.753.236 1.336-.905 1.923-.717 1.923-.717.382.963.142 1.674.07 1.85.448.49.72 1.114.72 1.877 0 2.686-1.638 3.278-3.197 3.45.251.216.475.643.475 1.296 0 .934-.009 1.688-.009 1.918 0 .187.127.404.482.336A6.996 6.996 0 0015 7.993 6.997 6.997 0 008 1z" clip-rule="evenodd"></path></g></svg>
						<a
							onMouseEnter={(e) => {
								e.currentTarget.style.textDecoration = "underline";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.textDecoration = "none";
							}}
							href="https://github.com/lakieungocquyet"
							style={{
								color: "inherit",
								textDecoration: "none",
								padding: 0,
								margin: 0,
							}}
						>
							https://github.com/lakieungocquyet
						</a>				
					</span>
					<span
						style={{
							fontWeight: "400",
							color: "#555",
							display: "flex",
							flexDirection: 'row',
							alignItems: "center",
							gap: '10px',
							width: "100%",
							justifyContent: "start"
						}}				
					>
						<svg style={{ flexShrink: 0 }} width="23px" height="23px" fill="#555" viewBox="-2 0 37 32" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M16 0c-8.839 0-16 7.161-16 16s7.161 16 16 16c8.839 0 16-7.161 16-16s-7.161-16-16-16zM9.823 5.839c0.704 0 1.265 0.573 1.265 1.26 0 0.688-0.561 1.265-1.265 1.265-0.692-0.004-1.26-0.567-1.26-1.265 0-0.697 0.563-1.26 1.26-1.26zM8.864 9.885h1.923v13.391h-1.923zM13.615 9.885h5.197c4.948 0 7.125 3.541 7.125 6.703 0 3.439-2.687 6.699-7.099 6.699h-5.224zM15.536 11.625v9.927h3.063c4.365 0 5.365-3.312 5.365-4.964 0-2.687-1.713-4.963-5.464-4.963z"></path> </g></svg>
						<a
							onMouseEnter={(e) => {
								e.currentTarget.style.textDecoration = "underline";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.textDecoration = "none";
							}}
							href="https://orcid.org/0009-0008-0383-1092"
							style={{
								color: "inherit",
								textDecoration: "none",
								padding: 0,
								margin: 0,
							}}
						>
							https://orcid.org/0009-0008-0383-1092
						</a>				
					</span>		
					<span
						style={{
							fontWeight: "400",
							color: "#555",
							display: "flex",
							flexDirection: 'row',
							alignItems: "center",
							gap: '10px',
							width: "100%",
							justifyContent: "start",
							boxSizing: "border-box"
						}}				
					>
						<svg width="23" height="23" style={{ flexShrink: 0 }} viewBox="-2 0 28 25" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M0 12.5C0 5.59644 5.59644 0 12.5 0C19.4036 0 25 5.59644 25 12.5C25 19.4036 19.4036 25 12.5 25C5.59644 25 0 19.4036 0 12.5Z" fill="#555555"/>
							<path d="M17.1705 5.00022C16.6592 5.00022 16.228 5.11897 15.8748 5.35334C15.523 5.58896 15.2686 5.93833 15.1167 6.40332C15.087 6.4926 15.0636 6.58387 15.0467 6.67645C15.027 6.78631 15.0107 6.89678 14.998 7.00769C14.9814 7.15866 14.971 7.31024 14.9667 7.46206C14.9605 7.63831 14.9586 7.85018 14.9586 8.09705C14.9581 8.30895 14.961 8.52085 14.9674 8.73267C14.9716 8.88448 14.9821 9.03606 14.9986 9.18703C15.0109 9.29796 15.027 9.40843 15.0467 9.51828H15.0436C15.0609 9.61102 15.0845 9.70248 15.1142 9.79202C15.2674 10.2564 15.5205 10.6064 15.873 10.842C16.2261 11.077 16.658 11.1945 17.1698 11.1945C17.6698 11.1945 18.1298 11.0614 18.4854 10.8176C18.8417 10.5739 19.0729 10.2451 19.2198 9.7864C19.2673 9.63953 19.3042 9.43765 19.3304 9.20516C19.3533 8.95439 19.3623 8.70255 19.3573 8.45079V7.9383C19.3573 7.87893 19.3279 7.84955 19.2698 7.84955H17.3548C17.2961 7.84955 17.2673 7.87893 17.2673 7.93768V8.53517C17.2673 8.59392 17.2961 8.62267 17.3548 8.62267H18.3961C18.4311 8.62267 18.4486 8.64142 18.4486 8.67642C18.4486 8.90141 18.4486 9.06391 18.4261 9.21703C18.4023 9.36953 18.3636 9.4964 18.3342 9.59578C18.2667 9.8364 18.1167 10.0108 17.9354 10.1433C17.7542 10.2758 17.4742 10.362 17.1686 10.362C16.828 10.362 16.6055 10.2683 16.4123 10.1414C16.2211 10.0145 16.0892 9.85765 15.9936 9.56953C15.9434 9.4152 15.9125 9.25522 15.9017 9.09328C15.8921 8.95677 15.885 8.82008 15.8805 8.68329C15.8742 8.52079 15.8717 8.3258 15.8717 8.09642C15.8712 7.90097 15.8741 7.70553 15.8805 7.51018C15.8849 7.37338 15.8922 7.23669 15.9023 7.10019C15.9138 6.93869 15.9448 6.77918 15.9948 6.6252C16.0731 6.36816 16.2367 6.1455 16.4586 5.99395C16.6736 5.84146 16.8292 5.77396 17.1692 5.77396C17.4867 5.77396 17.6786 5.83396 17.8842 5.96333C18.0904 6.0927 18.2142 6.27083 18.3617 6.54145C18.3911 6.6002 18.4311 6.6152 18.4854 6.5852L19.1379 6.31645C19.1848 6.28645 19.1942 6.24458 19.1642 6.19208C19.0866 6.02606 18.9888 5.87029 18.8729 5.72833C18.7516 5.58102 18.6085 5.45309 18.4486 5.34896C18.2744 5.23572 18.0841 5.14933 17.8842 5.09272C17.6519 5.0282 17.4116 4.99705 17.1705 5.00022ZM10.0649 8.64767C9.0087 8.64767 8.16746 8.70142 7.37935 8.70142C6.66311 8.70142 5.94749 8.70142 5.5 8.68329V9.20266L6.17999 9.32766C6.64498 9.41765 6.91373 9.63265 6.91373 10.7426V17.7975C6.91373 18.9081 6.64498 19.1225 6.17999 19.2119L5.5 19.3369V19.8569C5.98312 19.8388 6.82498 19.8031 7.66559 19.8031C8.47183 19.8031 9.50994 19.8388 9.95743 19.8569V19.3375L9.0262 19.2125C8.54308 19.1406 8.29246 18.9081 8.29246 17.7975V14.8076C8.72245 14.8432 9.0987 14.8432 9.67119 14.8432C10.7637 16.795 11.8024 18.2631 12.393 18.9431C12.9305 19.5881 13.7536 20 14.7924 20C15.0967 20 15.4192 19.9463 15.6161 19.8563V19.3913C14.9717 19.3913 14.3267 18.9438 13.8611 18.4425C13.0736 17.5825 12.0174 16.2038 11.1393 14.6463C12.5893 14.3057 13.6643 12.9451 13.6643 11.5839C13.6643 9.5789 12.1062 8.64767 10.0649 8.64767ZM9.74306 9.4539C11.2468 9.4539 12.1424 10.2414 12.1424 11.6739C12.1424 13.0882 11.1755 14.0376 9.58182 14.0376C8.97307 14.0376 8.70433 14.0188 8.29246 13.9838V9.49015C8.70495 9.45328 9.25994 9.4539 9.74306 9.4539Z" fill="white"/>
						</svg>
						<a
							onMouseEnter={(e) => {
								e.currentTarget.style.textDecoration = "underline";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.textDecoration = "none";
							}}
							href="https://www.researchgate.net/profile/Quyet-La"
							style={{
								color: "inherit",
								textDecoration: "none",
								padding: 0,
								margin: 0,
								overflowWrap: "anywhere"
							}}
						>
							https://www.researchgate.net/profile/Quyet-La
						</a>				
					</span>							
				</div>
			</div>
			{/* 
				>>>>>>>>>> >>>>>>>>>> >>>>>>>>>> >>>>>>>>>> >>>>>>>>>>
										RIGHT
				<<<<<<<<<< <<<<<<<<<< <<<<<<<<<< <<<<<<<<<< <<<<<<<<<<
			*/}
			<div
				style={{
					width: '100%',
					gridArea: 'right',
					border: "1px solid #E2E8F0", borderRadius: "10px",
					boxSizing: "border-box",		
					padding: "50px 50px"			
				}}			
			>
				<div
					style={{
						boxSizing: "border-box",
						display: 'flex',
						flexDirection: "column",
						alignItems: "start",
						gap: "40px",
						width: '100%',					
					}}
				>
					<div
						className='academic_background'
						style={{
							display: 'flex',
							flexDirection: "column",
							alignItems: "start",
							gap: "30px",
							width: '100%',
						}}
					>
						<span
							style={{
								fontSize: "20px",
								fontWeight: '500'
							}}
						>
							ACADEMIC BACKGROUND
						</span>
						<div
							style={{
								display: "flex",
								flexDirection: "row",
								alignItems: 'start',
								width: "100%",
								gap: "30px",
								boxSizing: "border-box"
							}}
						>
							<img src={hust_logo} alt="hust_logo" width={60}/>
							<div
								className='bachelor'
								style={{
									display: 'flex',
									flexDirection: "column",
									alignItems: "start",
									gap: "20px",
									width: '100%'									
								}}						
							>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "15px",
										width: '100%'										
									}}
								>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "15px",
												fontWeight: '500'
											}}
										>
											Bachelor’s degree in Bioengineering (four-year program)
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											2021 - 2025
										</span>
									</span>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
												fontStyle: "italic"
											}}
										>
											School of Chemistry and Life Sciences (SCLS), Hanoi University of Science and Technology (HUST)
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											Hanoi, Vietnam
										</span>
									</span>					
								</div>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "10px",
										width: '100%'										
									}}							
								>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										Grade: 3.71/4.00 (9.28/10.00)
									</span>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										Ranked: 3/123 (Top 3%), Department of Bioengineering
									</span>		
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										Bachelor thesis: "Development of a Pipeline for Human Exome Sequencing Data Analysis"
									</span>															
								</div>
							</div>
						</div>
					</div>			
					<div
						className='honors_and_awards'
						style={{
							display: 'flex',
							flexDirection: "column",
							alignItems: "start",
							gap: "30px",
							width: '100%',
						}}						
					>
						<span
							style={{
								fontSize: "20px",
								fontWeight: '500'
							}}
						>
							HONORS & AWARDS
						</span>
						<div
							className='hust'
							style={{
								display: 'flex',
								flexDirection: "column",
								alignItems: "start",
								gap: "20px",
								width: '100%'									
							}}						
						>
							<span
								style={{
									fontSize: "15px",
									fontWeight: '500'
								}}
							>
								Hanoi University of Science and Technology
							</span>			
							<div
								style={{
									display: 'flex',
									flexDirection: "column",
									alignItems: "start",
									gap: "10px",
									width: '100%'										
								}}							
							>
								<span
									style={{
										display: 'flex',
										flexDirection: "row",	
										alignItems: "center",
										justifyContent: "space-between",
										width: '100%'				
									}}
								>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										HUST Fully-funded Merit-based Scholarship Type B for Excellent students
									</span>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										2025
									</span>																	
								</span>								
								<span
									style={{
										display: 'flex',
										flexDirection: "row",	
										alignItems: "center",
										justifyContent: "space-between",
										width: '100%'				
									}}
								>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										HUST Fully-funded Merit-based Scholarship Type A for Excellent students
									</span>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										2024
									</span>																	
								</span>	
								<span
									style={{
										display: 'flex',
										flexDirection: "row",	
										alignItems: "center",
										justifyContent: "space-between",
										width: '100%'				
									}}
								>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										HUST Fully-funded Merit-based Scholarship Type A for Excellent students
									</span>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										2023
									</span>																	
								</span>	
								<span
									style={{
										display: 'flex',
										flexDirection: "row",	
										alignItems: "center",
										justifyContent: "space-between",
										width: '100%'				
									}}
								>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										HUST Fully-funded Merit-based Scholarship Type B for Excellent students
									</span>
									<span
										style={{
											fontSize: "13px", color: "#555"
										}}
									>
										2023
									</span>																	
								</span>																	
							</div>
						</div>					
					</div>
					<div
						className='publication'
						style={{
							display: 'flex',
							flexDirection: "column",
							alignItems: "start",
							gap: "30px",
							width: '100%',
						}}						
					>
						<span
							style={{
								fontSize: "20px",
								fontWeight: '500',
							}}
						>
							PUBLICATION
						</span>	
						<p
							style={{
								margin: 0, fontSize: 13, lineHeight: 1.5, overflowWrap: "anywhere", color: "#555",
							}}
						>
							<span
								style={{
									fontWeight: "600",
									color: '#000'
								}}
							>
								[1]{"\u00A0".repeat(5)}
							</span>
							{citation.format("bibliography", { format: "text", template: "apa", lang: "en-US" }).trim().split(/(https?:\/\/\S+)/g).map((part, i) =>
								i % 2 === 1 ? (
								<a
									key={i}
									href={part}
									target="_blank"
									rel="noopener noreferrer"
									style={{color: "#337ab7", textDecoration: "none", textUnderlineOffset: 3}}
									onMouseEnter={(e) => {
										e.currentTarget.style.textDecoration = "underline";
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.textDecoration = "none";
									}}									
									
								>
									{part.replace(/^https?:\/\//, "")}
								</a>
								) : (
								part
								)
							)}
						</p>
					</div>	
					<div
						className='professional_background'
						style={{
							display: 'flex',
							flexDirection: "column",
							alignItems: "start",
							gap: "30px",
							width: '100%',
						}}
					>
						<span
							style={{
								fontSize: "20px",
								fontWeight: '500'
							}}
						>
							PROFESSIONAL BACKGROUND
						</span>
						<div
							style={{
								display: "flex",
								flexDirection: "row",
								alignItems: 'start',
								width: "100%",
								gap: "30px",
								boxSizing: "border-box"
							}}
						>
							<img src={igr_logo} alt="Avatar" width={60}/>
							<div
								className='bachelor'
								style={{
									display: 'flex',
									flexDirection: "column",
									alignItems: "start",
									gap: "20px",
									width: '100%'									
								}}						
							>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "15px",
										width: '100%'										
									}}
								>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "15px",
												fontWeight: '500'
											}}
										>
											Undergraduate research intern
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											March 2025 - July 2025
										</span>
									</span>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
												fontStyle: "italic"
											}}
										>
											Institute of Genome Research (IGR), Vietnam Academy of Science and Technology (VAST)
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											Hanoi, Vietnam
										</span>
									</span>					
								</div>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "10px",
										width: '100%'										
									}}							
								>
									<span
										style={{
											fontSize: "13px", color: "#555",
											display: "flex", flexDirection: "column", gap: "10px"
										}}
									>
										<span>
											Genetic profiling of a neurofibromatosis type 1 Vietnamese patient with complicated pheochromocytomas and colorectal tumors 
										</span>
										<span>
											<strong> Publication: </strong>
											{" "}
											<a
												onMouseEnter={(e) => {
													e.currentTarget.style.textDecoration = "underline";
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.textDecoration = "none";
												}}
												href="https://doi.org/10.37349/en.2025.1006102"
												style={{
													color: "#337ab7",
													textDecoration: "none",
													padding: 0,
													margin: 0,
												}}
											>
												https://doi.org/10.37349/en.2025.1006102
											</a>											
										</span>
									</span>														
								</div>
							</div>
						</div>
						<div
							style={{
								display: "flex",
								flexDirection: "row",
								alignItems: 'start',
								width: "100%",
								gap: "30px",
								boxSizing: "border-box"
							}}
						>
							<img src={ib_logo} alt="Avatar" width={60}/>
							<div
								className='bachelor'
								style={{
									display: 'flex',
									flexDirection: "column",
									alignItems: "start",
									gap: "20px",
									width: '100%'									
								}}						
							>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "15px",
										width: '100%'										
									}}
								>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "15px",
												fontWeight: '500'
											}}
										>
											Bioinformatics researcher
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											August 2025 - February 2027
										</span>
									</span>
									<span
										style={{
											display: 'flex',
											flexDirection: "row",	
											alignItems: "center",
											justifyContent: "space-between",
											width: '100%'				
										}}
									>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
												fontStyle: "italic"
											}}
										>
											Center for Biomedical and Pharmaceutical Research, Institute of Biology (IB), Vietnam Academy of Science and Technology (VAST)
										</span>
										<span
											style={{
												fontSize: "13px",
												fontWeight: '400',
											}}							
										>
											Hanoi, Vietnam
										</span>
									</span>					
								</div>
								<div
									style={{
										display: 'flex',
										flexDirection: "column",
										alignItems: "start",
										gap: "10px",
										width: '100%'										
									}}							
								>
									<span
										style={{
											fontSize: "13px", color: "#555",
											display: "flex", flexDirection: "column", gap: "10px"
										}}
									>
										<span>
											Development of a Bioinformatics Pipeline for Human Exome Sequencing Data Analysis
										</span>
										<span>
											<strong> GitHub: </strong>
											{" "}
											<a
												onMouseEnter={(e) => {
													e.currentTarget.style.textDecoration = "underline";
												}}
												onMouseLeave={(e) => {
													e.currentTarget.style.textDecoration = "none";
												}}
												href="https://github.com/lakieungocquyet/ngs-pipeline"
												style={{
													color: "#337ab7",
													textDecoration: "none",
													padding: 0,
													margin: 0,
												}}
											>
												https://github.com/lakieungocquyet/ngs-pipeline
											</a>											
										</span>
									</span>
								</div>
							</div>
						</div>						
					</div>											
				</div>
			</div>
		</div>
	)
}

export default App

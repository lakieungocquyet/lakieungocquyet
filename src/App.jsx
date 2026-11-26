import { useState } from 'react'
import { Cite } from "@citation-js/core";
import "@citation-js/plugin-bibtex";
import "@citation-js/plugin-ris";
import "@citation-js/plugin-csl";
import Divider from './components/ui/Divider'
import avatar from "./assets/logo.svg"
import hust_logo from "./assets/HUST_logo.png"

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
				gridTemplateColumns: "1fr 3.5fr",
				gridTemplateAreas: "'left right'",
				columnGap: "25px",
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
				<img src={avatar} alt="Avatar" width={300} style={{border: "1px solid #E2E8F0", borderRadius: "50%"}}/>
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
						display: 'flex', flexDirection: 'column', gap: "10px",	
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
						<svg width="25px" height="25px" viewBox="0 0 192 192" xmlns="http://www.w3.org/2000/svg" fill="none"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path stroke="#555" stroke-linejoin="round" stroke-width="12" d="M22 57.265V142c0 5.523 4.477 10 10 10h24V95.056l40 30.278 40-30.278V152h24c5.523 0 10-4.477 10-10V57.265c0-13.233-15.15-20.746-25.684-12.736L96 81.265 47.684 44.53C37.15 36.519 22 44.032 22 57.265Z"></path></g></svg>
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
						<svg width="25px" height="25px" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill="#555" fill-rule="evenodd" d="M8 1C4.133 1 1 4.13 1 7.993c0 3.09 2.006 5.71 4.787 6.635.35.064.478-.152.478-.337 0-.166-.006-.606-.01-1.19-1.947.423-2.357-.937-2.357-.937-.319-.808-.778-1.023-.778-1.023-.635-.434.048-.425.048-.425.703.05 1.073.72 1.073.72.624 1.07 1.638.76 2.037.582.063-.452.244-.76.444-.935-1.554-.176-3.188-.776-3.188-3.456 0-.763.273-1.388.72-1.876-.072-.177-.312-.888.07-1.85 0 0 .586-.189 1.924.716A6.711 6.711 0 018 4.381c.595.003 1.194.08 1.753.236 1.336-.905 1.923-.717 1.923-.717.382.963.142 1.674.07 1.85.448.49.72 1.114.72 1.877 0 2.686-1.638 3.278-3.197 3.45.251.216.475.643.475 1.296 0 .934-.009 1.688-.009 1.918 0 .187.127.404.482.336A6.996 6.996 0 0015 7.993 6.997 6.997 0 008 1z" clip-rule="evenodd"></path></g></svg>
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
						<svg width="25px" height="25px" fill="#555" viewBox="-2 0 37 32" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M16 0c-8.839 0-16 7.161-16 16s7.161 16 16 16c8.839 0 16-7.161 16-16s-7.161-16-16-16zM9.823 5.839c0.704 0 1.265 0.573 1.265 1.26 0 0.688-0.561 1.265-1.265 1.265-0.692-0.004-1.26-0.567-1.26-1.265 0-0.697 0.563-1.26 1.26-1.26zM8.864 9.885h1.923v13.391h-1.923zM13.615 9.885h5.197c4.948 0 7.125 3.541 7.125 6.703 0 3.439-2.687 6.699-7.099 6.699h-5.224zM15.536 11.625v9.927h3.063c4.365 0 5.365-3.312 5.365-4.964 0-2.687-1.713-4.963-5.464-4.963z"></path> </g></svg>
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
								gap: "15px",
								boxSizing: "border-box"
							}}
						>
							<img src={hust_logo} alt="hust_logo" width={50}/>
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
												fontSize: "15px",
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
					{/* <div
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
								gap: "15px",
								boxSizing: "border-box"
							}}
						>
							<img src={hust_logo} alt="Avatar" width={50}/>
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
												fontSize: "15px",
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
					</div>					 */}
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
								margin: 0, fontSize: 13, lineHeight: 1.5, overflowWrap: "anywhere", color: "#555"
							}}
						>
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
				</div>
			</div>
		</div>
	)
}

export default App

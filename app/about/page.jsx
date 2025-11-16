import React from 'react';
import styles from './about.module.css'; // Ensure the path is correct
import { FaGithub, FaFacebook, FaLinkedin, FaInstagram } from 'react-icons/fa';
import Image from 'next/image';
import Head from 'next/head';
import { DiBootstrap, DiCss3, DiHtml5, DiJavascript1, DiMongodb, DiNodejs, DiReact } from 'react-icons/di';
import { SiC, SiExpress, SiFirebase } from 'react-icons/si';
import Link from 'next/link';

const About = () => {
  return (
    <>
    
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
    <div className={`container ${styles.container}`}>
      
      <div class={styles.con}>
      <div className={styles.headerLeft}>
        <h1>About Me</h1>
          
        <p className={styles.p1}>
          <strong className={styles.s1}>Education:</strong><br />
          <br/>
          M.Tech in Electronics and Communication Engineering
Vemu Institute of Technology, Chittoor — CGPA: 8.5 (Pursuing, Expected Apr 2026)
<br/>
<br/>
B.Tech in Electronics and Communication Engineering
Siddharth Institute of Engineering and Technology — CGPA: 8.88 (2023)
<br/><br/>
Intermediate
Sri Chaitanya Junior College — CGPA: 7.54 (2019)
<br/>
<br/>
SSC
Sri Chaitanya Children’s Academy — CGPA: 8.3 (2017)
           <br/>
         
        </p><br />
        
        <p className={styles.p2}>
          <strong className={styles.s2}>Technical Skills:</strong><br/><br />
         <h4 className={styles.hh1}> Production & Process Management:</h4>
UPH & Yield Monitoring | Material Handling | 5S Implementation | Process Optimization | Assembly & Packing Operations<br/><br />
<h4 className={styles.hh1}> Software & Tools:</h4>
MS Excel | MS Word | MS PowerPoint |  Production Monitoring Systems<br/><br />
<h4 className={styles.hh1}> Programming & Web Skills:</h4>
HTML | CSS | Full Stack Development (Tap Academy Certified)<br/><br />
<h4 className={styles.hh1}> Other Skills:</h4>
Team Leadership | Problem Solving | Communication | Continuous Improvement
        </p><br />
        
        <div>
          <a href="https://github.com/pothaakhila?tab=repositories" target="_blank" rel="noopener noreferrer">
            <FaGithub className={styles.icon} />
          </a>
          <a href="https://facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">
            <FaFacebook className={styles.icon} />
          </a>
          <a href="https://www.instagram.com/queen_of_mineworld/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className={styles.icon} />
          </a>
          <a href="https://www.linkedin.com/in/potha-akhila-6210491ba/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className={styles.icon} />
          </a>
        </div>
      </div>

    
      <div className={styles.circularImageContainer}>
      <header className={styles.b}>
      <Image src="/akhila/photo.jpeg" alt="Header Image"    width={100} height={100} className={styles.img1} />
    
    </header>
      </div>
<div className={styles.back}>
      {/* Adding more icon backgrounds */}
      <div className={styles.iconBackground}>
        <FaLinkedin size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaFacebook size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaInstagram size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaGithub size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaLinkedin size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaFacebook size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaInstagram size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaGithub size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaLinkedin size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaFacebook size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaInstagram size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaGithub size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaLinkedin size={30} />
      </div>
      <div className={styles.iconBackground}>
        <FaFacebook size={30} />
      </div>
      </div>
      </div>


      <div className={styles.project}>
        <h1 className={styles.proj}>PROJECTS</h1>
      <div data-aos="fade-up" data-aos-duration="2000" id="service" className={styles.section}>
      <div className="container Services_sec">
        <div className="row mt-3">
          {/* Project 1 */}
          <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="4000">
            <div className={styles.card}>
              <h2 className={styles.head}>SOLAR POWERED AUTOMATED MULTITASKING AGRICULTURE ROBOT</h2>
              <p className={styles.Des1}>This is a Solar-Powered Automated</p>
              <p className={styles.Des5}>Multitasking Agriculture Robot Project</p>
              <div className={styles.iconContainer}>
                <span className={styles.icon}><SiC /></span>
              </div>
              {/* Static image */}
              <Image 
                src='/akhila/project1.jpg'
                alt='Solar Powered Automated Multitasking Agriculture Robot'
                className={styles.cardImage}
                width={100} 
                height={100} 
              />
            </div>
          </div>

          {/* Project 2 */}
          <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="4000">
            <div className={styles.card}>
              <h2 className={styles.head}>E-COMMERCE WEB APPLICATION</h2>
              <p className={styles.Des2}>This is an e-commerce web application</p>
              <p className={styles.Des5}>for online shopping Project</p>
              <div className={styles.iconContainer}>
                <span className={styles.icon}><DiMongodb /></span>
                <span className={styles.icon}><SiExpress /></span>
                <span className={styles.icon}><DiReact /></span>
                <span className={styles.icon}><DiNodejs /></span>
              </div>
              {/* Static image */}
              <Image 
                src='/akhila/project2.jpg'
                alt='E-Commerce Web Application'
                className={styles.cardImage}
                width={100} height={100} 
              />
            </div>
          </div>

          {/* Project 3 */}
          <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="4000">
            <div className={styles.card}>
              <h2 className={styles.head}>FRONTEND DESIGN</h2>
              <p className={styles.Des3}>Design and develop the frontend</p>
              <p className={styles.Des5}>of web applications Project</p>
              <div className={styles.iconContainer}>
                <span className={styles.icon}><DiHtml5 /></span>
                <span className={styles.icon}><DiCss3 /></span>
                <span className={styles.icon}><DiBootstrap /></span>
                <span className={styles.icon}><DiJavascript1 /></span>
              </div>
              {/* Static image */}
              <Image 
                src='/akhila/project3.jpg'
                alt='Frontend Design'
                className={styles.cardImage}
                width={100} height={100} 
              />
            </div>
          </div>

          {/* Project 4 */}
          <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-duration="4000">
            <div className={styles.card}>
              <h2 className={styles.head}>A246C APPLE PRODUCT</h2>
             
              <p className={styles.Des5}>Production targets (UPH & yield)
</p>
<p className={styles.Des5}>
* Process compliance & material flow</p>
<p className={styles.Des5}>
* Team supervision & training</p>
<p className={styles.Des5}>
* NPI support & quality monitoring</p>
              <p className={styles.Des5}>* 5S & downtime reduction</p>
             
              {/* Static image */}
              <Image
                src='/akhila/project44.png'
                alt='APPLE PRODUCT'
                className={styles.cardImage}
                width={100} height={100} 
              />
            </div>
          </div>
          
        </div>
      </div>
    </div>
      </div>
    <div className={styles.lin}>
    <div className={styles.linkss}>
              <Link href="/about">About</Link>
              <Link href="/portfolio">Portfolio</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <p className={styles.copyright}>
              &copy; {new Date().getFullYear()} Potha Akhila. All rights reserved.
            </p>

    </div>
    </div>
    </>
  );
};

export default About;

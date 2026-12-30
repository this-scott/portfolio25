import Image from "next/image";
import fire from "@/assets/th2025_crop.jpg"
import aboutme_photo from "@/assets/GradPhotoCrop.jpg"
import { ProjectGallery } from "@/components/projectGallery";
import { projectCategories } from "@/data/projects";
import Link from "next/link";
import { fetchLeetcodeValue } from "@/lib/lcqueries";


export default async function Home() {
const problemsCompleted = await fetchLeetcodeValue("this-scott", "submissionCount")

  return (
    <div className="font-sans min-h-screen pt-8 pb-20 lg:pt-20">
      <main className="flex w-full max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-12 object-fill flex-col gap-10 lg:items-start xl:gap-30">
        <div id="top" className="flex flex-col w-full snap-start">
          <div className="flex flex-row gap-3 justify-end pb-4">
            <a target="_blank" rel="noopener noreffer" href="https://scott-cv-presentation-slide-resources.s3.us-east-1.amazonaws.com/Scott_Styslinger_Resume.pdf" className="font-medium hover:underline">Resume</a>
            <a target="_blank" rel="noopener noreffer" href="https://github.com/this-scott" className="font-medium hover:underline">Github</a>
            <a target="_blank" rel="noopener noreffer" href="https://linkedin.com/in/this-scott" className="font-medium hover:underline">LinkedIn</a>
          </div>
          <div className="flex flex-row flex-wrap justify-evenly h-full">
            <div id="maintitle" className="pr-2 lg:pr-0 flex-1 flex flex-col items-start justify-center">
              <div id="not another div">
                <h4 className="text-xl">{"Hi I'm"}</h4>
                <h1 className="font-bold text-6xl sm:text-8xl">Scott Styslinger</h1>
                <h4 className="pt-4 text-xl">MS Applied Machine Learning, SWE with Robotics and Full Stack Experience</h4>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <div className="rounded-lg p-2 bg-[#faf8f4] shadow-[0_8px_24px_rgba(110,51,32,0.15)]">
                <Image className="w-full h-auto object-contain rounded-sm" src={fire} alt="landing_photo"></Image>
              </div>
            </div>
          </div>
        </div>
        <div id="about" className="flex flex-col flex-wrap w-full snap-start">
          <h1 className="md:text-center font-bold text-6xl pb-4">About Me</h1>
          <div className="flex flex-row flex-wrap justify-evenly h-full gap-8">
            <div id="aboutmetext" className="flex-1 flex flex-col">
              <div className="pt-2">
                <h2 className="font-bold text-3xl pb-3">Education</h2>
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-bold text-2xl">M.S. Applied Machine Learning</h3>
                    <h4 className="font-bold text-xl">University of Maryland</h4>
                    <p className="text-lg">In Progress · Expecting May 2027</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">B.S. Information Science</h3>
                    <h4 className="font-bold text-xl">University of Pittsburgh</h4>
                    <p className="text-lg">CS Minor · GPA: 3.2 · May 2025</p>
                    <ul className="list-disc ml-6 text-lg">
                      <li className="pt-1"><strong>Undergraduate Researcher</strong> @ CMU Robotics Institute, Biorobotics Lab (2 years)</li>
                      <li className="pt-1"><strong>VP of Public Relations</strong> for the Kappa Theta Pi Co-Ed Fraternity (2 years)</li>
                      <li className="pt-1"><strong>VP of Philanthropy</strong> for the Alpha Sigma Phi Fraternity (1 year)</li>
                      <li className="pt-1">4 time hackathon competitor (1 award)</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="pt-6">
                <h2 className="font-bold text-3xl pb-3">Previous Roles</h2>
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="text-2xl font-bold">Software Engineer @ Capitol CNCT</h3>
                    <p className="text-lg">September 2025–December 2026</p>
                    <p className="text-lg pt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Software Systems Intern @ Journey Robotics</h3>
                    <p className="text-lg">April 2025–August 2025</p>
                    <p className="text-lg pt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Undergraduate Researcher @ CMU Biorobotics Lab</h3>
                    <p className="text-lg">September 2023–April 2025</p>
                    <p className="text-lg pt-1">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </div>
                </div>
              </div>
              <details className="group pt-6">
                <summary className="cursor-pointer list-none font-bold text-2xl flex items-center gap-2 select-none [&::-webkit-details-marker]:hidden">
                  <span className="inline-block text-xl transition-transform duration-150 group-open:rotate-90" aria-hidden="true">
                    ▸
                  </span>
                  <span>More Information</span>
                </summary>
                <div className="flex flex-col gap-5 pt-6">
                  <div>
                    <h3 className="text-2xl">
                      <a className="font-bold hover:underline" target="_blank" rel="noopener noreffer" href="https://scott-cv-presentation-slide-resources.s3.us-east-1.amazonaws.com/Scott_Styslinger_AWS_Certified_Cloud_Practitioner_certificate.pdf">
                        AWS Certified Cloud Practitioner
                      </a>
                    </h3>
                    <ul className="list-disc ml-6 text-lg">
                      <li>Expires August 2029</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">
                      <a className="font-bold hover:underline" target="_blank" rel="noopener noreffer" href="https://leetcode.com/u/this-scott/">
                        Completed {problemsCompleted} Leetcode problems 
                      </a>
                    </h3>
                  </div>
                  <div>
                    <h3 className="font-bold text-2xl">Non-Technical Jobs</h3>
                    <ul className="list-disc ml-6 text-lg">
                      <li className="pt-1"><strong>Front of House</strong> @ Tatte (Fall 2025–June 2026)</li>
                      <li className="pt-1"><strong>DC Tour Guide</strong> @ US Ghost Adventures (Summer 2023)</li>
                      <li className="pt-1"><strong>Busboy</strong> @ Local Country Club (Summer 2023)</li>
                      <li className="pt-1"><strong>Summer Camp Counselor</strong> @ Lavner Edu (End Summer 2022)</li>
                      <li className="pt-1"><strong>Delivery Driver</strong> @ Domino{"'"}s (Spring+Summer 2021)</li>
                    </ul>
                  </div>
                </div>
              </details>
            </div>
            <div className="w-full md:w-1/4 rounded-lg p-2 bg-[#faf8f4] shadow-[0_8px_24px_rgba(110,51,32,0.15)] self-start">
              <Image className="w-full h-auto object-contain rounded-sm" src={aboutme_photo} alt="aboutme_photo"></Image>
            </div>
          </div>
        </div>
        <div id="projects" className="flex flex-col w-full gap-12 snap-start">
          <div className="flex justify-center">
            <div className="flex flex-col">
              <h2 className="text-2xl pt-2">Here are some</h2>
              <h1 className="font-bold text-5xl">{"Projects I've worked on"}</h1>
              <h3 className="pt-2">(The Gallery Section)</h3>
            </div>
          </div>
          <ProjectGallery categories={projectCategories} />
          
          <div id="More projects link" className="flex w-full justify-center pt-6">
            <div className="flex flex-col">
              <h2 className="text-2xl pt-2">You can find</h2>
              <Link target="_blank" rel="noopener noreffer" href={`https://github.com/this-scott`}><h1 className="font-bold text-4xl underline">More Projects on Github</h1></Link>
            </div>
          </div>
        </div>
        
        {/* Contact me might go. Could also trade for a simpler best ways to reach me */}
        <div id="contact" className="w-full pt-5 px-4 sm:px-8 lg:px-10 snap-start">
          <div className="flex flex-wrap justify-center">
            <div className="flex flex-col text-xl justify-center">
              <h1 className="font-bold text-4xl md:text-4xl text-center">Contact Me</h1>
              <div className="flex flex-col">
              <h3>I put together and self hosted this website in less than two weeks. Since then it{"'"}s only been occasional maintenance. If you feel I{"'"}d be a good fit for your project or company I{"'"}d love to get in touch: </h3>
              <h3></h3>
              </div>
              <div className="flex flex-row font-medium px-4 sm:px-8 lg:px-12 justify-evenly p-3">
                <a target="_blank" rel="noopener noreffer" href="https://scott-cv-presentation-slide-resources.s3.us-east-1.amazonaws.com/Scott_Styslinger_Resume.pdf"><h1 className="hover:font-bold hover:underline ">Resume</h1></a>
                <a target="_blank" rel="noopener noreffer" href="https://github.com/this-scott"><h1 className="hover:font-bold hover:underline">Github</h1></a>
                <a target="_blank" rel="noopener noreffer" href="https://linkedin.com/in/this-scott"><h1 className="hover:font-bold hover:underline">LinkedIn</h1></a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

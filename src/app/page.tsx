"use client";

import Head from "next/head";
import Image from "next/image";
import { FaWhatsapp, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import photoprofile from "@/components/2X3HH.jpg";
export default function Home() {
  const whatsappNumber = "+6281350021396";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const linkedinLink = "https://www.linkedin.com/in/melvin-sumardi-2b1a74206/";
  const githubLink = "https://github.com/LegendS21";
  const email = "melvinsumardi21@gmail.com";

  return (
    <>
      <Head>
        <title>Melvin Sumardi - Software Developer</title>
        <meta
          name="description"
          content="Personal profile of Melvin Sumardi, Software Developer"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <div className="max-w-4xl w-full bg-white shadow-xl rounded-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:flex-shrink-0 p-4">
              <Image
                className="h-48 w-full object-cover md:w-48"
                src={photoprofile}
                alt="Melvin Sumardi"
                width={192}
                height={192}
              />
            </div>
            <div className="p-8">
              <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                Software Developer - Full Stack JavaScript
              </div>
              <h1 className="mt-1 text-4xl font-bold text-gray-900">
                Melvin Sumardi
              </h1>
              <p className="mt-2 text-gray-600">Tangerang, Indonesia</p>
              <div className="mt-4 flex space-x-4">
                <a
                  href={`mailto:${email}`}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <FaEnvelope className="inline mr-2" />
                  {email}
                </a>
                <a
                  href={linkedinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800"
                >
                  <FaLinkedin className="inline mr-2" />
                  LinkedIn
                </a>
                <a
                  href={githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-black"
                >
                  <FaGithub className="inline mr-2" />
                  Github/Portfolio
                </a>
              </div>
            </div>
          </div>
          <div className="px-8 py-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Summary</h2>
            <p className="text-gray-600 mb-6">
              Successfully completed an intensive bootcamp at Hacktiv8, where I
              was consistently challenged to learn new programming languages and
              technologies daily in a fast-paced environment. I was able to
              follow the program smoothly without repeating any classes,
              mastering Full Stack JavaScript concepts, and delivering
              real-world projects both individually and in teams. This
              experience sharpened my adaptability, problem-solving, and
              collaboration skills in web development.
            </p>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Skills</h2>
            <ul className="list-disc list-inside text-gray-600 mb-6">
              <li>
                <strong>Language:</strong> JavaScript
              </li>
              <li>
                <strong>Front End:</strong> React JS, Redux, Vue, React Native,
                HTML & CSS, Apollo Client, Tailwind CSS, Bootstrap
              </li>
              <li>
                <strong>Back End:</strong> Node JS, Express, Sequelize,
                PostgreSQL, GraphQL, Apollo Server, MongoDB, Redis, Rest API
              </li>
              <li>
                <strong>Testing:</strong> Jest, SuperTest
              </li>
            </ul>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Projects</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Mobile HackIg (October 2024)
                </h3>
                <p className="text-gray-600">
                  A mobile app using Expo and QR scanning
                </p>
                <p className="text-gray-500 italic">
                  Tech stack: React Native, Apollo, GraphQL, MongoDB Atlas,
                  MongoDB Compass
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-500 underline">
                  <a
                    href="https://melvin-nextklinik.vercel.app/login"
                    target="_blank"
                  >
                    NextKlinik (October 2024)
                  </a>
                </h3>
                <p className="text-gray-600">
                  A web-based clinic management system
                </p>
                <p className="text-gray-500 italic">
                  Tech stack: Next.js, TypeScript, Tailwind CSS, MongoDB Atlas,
                  MongoDB Compass
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-blue-500 underline">
                  <a href="https://eco-traveler.vercel.app" target="_blank">
                    EcoTravel (October 2024)
                  </a>
                </h3>
                <p className="text-gray-600">
                  A web-based travel planning platform (group project)
                </p>
                <p className="text-gray-500 italic">
                  Tech stack: Next.js, TypeScript, Tailwind CSS, MongoDB Atlas,
                  MongoDB Compass, OpenAI, PayPal
                </p>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">
              Certifications
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Hacktiv8
                </h3>
                <p className="text-gray-600">
                  Front End: React JS, Redux, Vue, React Native, HTML & CSS,
                  Apollo Client
                </p>
                <p className="text-gray-600">
                  Back End: Node JS, Express, Sequelize, PostgreSQL, GraphQL,
                  Apollo Server, MongoDB, Redis, and Rest API
                </p>
                <p className="text-gray-500 italic">Issued on November 2024</p>
                <p className="text-gray-500">
                  <a
                    href="https://ik.imagekit.io/vzuyf4yft/png2pdf.pdf?updatedAt=1731685293518"
                    target="_blank"
                    className="hover: cursor-pointer underline text-blue-600"
                  >
                    Certificate: Hacktiv8 Full Time Program (No expiration date)
                  </a>
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Go: The Complete Developer&apos;s Guide (Golang)
                </h3>
                <p className="text-gray-600">Back End: Golang</p>
                <p className="text-gray-500 italic">Issued on November 2024</p>
                <p className="text-gray-500">
                  <a
                    href="https://udemy-certificate.s3.amazonaws.com/image/UC-c88a7be4-10be-4135-b044-e5e32ec24840.jpg"
                    target="_blank"
                    className="hover: cursor-pointer underline text-blue-600"
                  >
                    Certificate: Udemy certificate (No expiration date)
                  </a>
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  HackerRank Certifications
                </h3>
                <ul className="list-disc list-inside text-gray-600">
                  <li>
                    <a
                      className="hover: cursor-pointer underline text-blue-600"
                      href="https://www.hackerrank.com/certificates/iframe/2d89d9921a12"
                      target="_blank"
                    >
                      Problem Solving (Basic)
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover: cursor-pointer underline text-blue-600"
                      href="https://www.hackerrank.com/certificates/iframe/60c7d9c7764a"
                      target="_blank"
                    >
                      JavaScript (Basic)
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover: cursor-pointer underline text-blue-600"
                      href="https://www.hackerrank.com/certificates/iframe/afda56e7b5a4"
                      target="_blank"
                    >
                      SQL (Basic)
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover: cursor-pointer underline text-blue-600"
                      href="https://www.hackerrank.com/certificates/iframe/090abe54bd6a"
                      target="_blank"
                    >
                      CSS (Basic)
                    </a>
                  </li>
                  <li>
                    <a
                      className="hover: cursor-pointer underline text-blue-600"
                      href="https://www.hackerrank.com/certificates/iframe/10afd2ad39ed"
                      target="_blank"
                    >
                      React (Basic)
                    </a>
                  </li>
                </ul>
                <p className="text-gray-500 italic">
                  All issued on November 2024
                </p>
                <p className="text-gray-500">
                  All certificates have no expiration date
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-4 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300"
        aria-label="Chat via WhatsApp"
      >
        <FaWhatsapp className="text-5xl" />
      </a>
    </>
  );
}

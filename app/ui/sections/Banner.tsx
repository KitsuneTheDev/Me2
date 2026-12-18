import { Smartphone, AtSign } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

function Banner() {
    return(
        <div className="banner-main grid grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-4 w-full h-fit pl-4">
            <div className="banner-left-decoration hidden md:flex md:col-start-1 md:row-start-2 md:row-span-2 flex-col items-start justify-start gap-3 pt-2 motion-safe:animate-slide-in-left">
                <div className="flex gap-2">
                    <span className="size-2 rounded-full bg-redorange" />
                    <span className="size-2 rounded-full bg-mediciblue" />
                    <span className="size-2 rounded-full bg-isabella" />
                </div>
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-mediciblue">
                    Model ME2
                </p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-isabella">
                    Series 01
                </p>
            </div>
            <div className="banner-info col-start-1 col-end-2 row-start-1 md:col-start-2 md:col-end-3 md:row-start-2 md:row-end-4 row-span-2 motion-safe:animate-up-appear">
                <div className="info-head pb-8">
                    <h1 className="text-3xl text-redorange md:text-5xl pb-1">Kitsu</h1>
                    <p className="text-[8px] font-medium text-mediciblue md:text-xs">Powered by Ozan Çelikkol</p>
                </div>
                <div className="info-body text-[10px] md:text-xs">
                    <div className="body-github pb-2 flex gap-2 items-end">
                        <FaGithub className='size-5 md:size-8' />
                        <a target='#' href='https://github.com/kitsunethedev'>kitsunethedev</a>
                    </div>
                    <div className="body-linkedin pb-2 flex gap-2 items-end">
                        <FaLinkedin className='size-5 md:size-8' />
                        <a href='https://www.linkedin.com/in/ozancelikkol/' target='#'>ozancelikkol</a>
                    </div>
                    <div className="body-details">
                        <div className="details-phone pb-2 flex gap-2 items-end">
                            <Smartphone className='size-5 md:size-8' />
                            <a href='tel:+905315220154'>(+90)5315220154</a>
                        </div>
                        <div className="details-mail pb-2 flex gap-2 items-end">
                            <AtSign className='size-5 md:size-8' />
                            <a href='mailto:celikkolozan@gmail.com'>celikkolozan@gmail.com</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="banner-right-decoration row-start-1 row-span-2 md:col-start-3 md:col-end-5 md:row-start-2 md:row-span-3 motion-safe:animate-slide-in-right aria-hidden">
                <svg viewBox="0 0 100 44" className="w-full h-full md:block hidden" >
                    <path d="M4 4 L100 4" strokeWidth="8" strokeLinecap="round" stroke="var(--color-redorange)" />
                    <path d="M24 16 L100 16" strokeWidth="8" strokeLinecap="round" stroke="var(--color-mediciblue)" />
                    <path d="M44 28 L100 28" strokeWidth="8" strokeLinecap="round" stroke="var(--color-isabella)" />
                </svg>
                <svg viewBox="0 0 100 100" className="w-full h-full md:hidden block motion-safe:animate-slide-in-right aria-hidden ">
                    <path d="M8 12 L100 12" strokeWidth="16" strokeLinecap="round" stroke="var(--color-redorange)" />
                    <path d="M28 40 L100 40" strokeWidth="16" strokeLinecap="round" stroke="var(--color-mediciblue)" />
                    <path d="M48 68 L100 68" strokeWidth="16" strokeLinecap="round" stroke="var(--color-isabella)" />
                </svg>
            </div>
            <div>

            </div>
        </div>
    );
}

export default Banner;
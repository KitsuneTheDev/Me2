import { Suspense } from "react";
import VFD from '@/app/components/vfd/VFD'

function Overview() {

    return(
        <div className="overview-main">
            <div className="main-head w-full flex gap-1 pl-4 items-stretch">
                <div className="head-main">
                    <h2 className="text-2xl leading-normal md:text-3xl md:leading-4.5">Features</h2>
                </div>
                <div className="head-details flex items-end">
                    <p className="text-mediciblue leading-6.5 text-xs md:text-sm">--read_only</p>
                </div>
            </div>
            <div className="main-body grid grid-cols-3 grid-rows-1 min-h-100 pl-4 pt-4">
                <div className="body-left">
                    <Suspense fallback={<p>Loading...</p>}>
                        <VFD />
                    </Suspense>
                </div>
                <div className="body-middle"></div>
                <div className="body-right bg-bone"></div>
            </div>
        </div>
    );
}

export default Overview;
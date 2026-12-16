function Overview() {

    return(
        <div className="overview-main">
            <div className="main-head w-full flex justify-between items-center px-4">
                <div className="head-main">
                    <h1 className="text-lg">Overview Terminal</h1>
                </div>
                <div className="head-details">
                    <p className="text-xs text-mediciblue">-- system features</p>
                </div>
            </div>
            <div className="main-body grid grid-cols-3 grid-rows-1 min-h-100">
                <div className="body-left crt col-span-2"></div>
                {/* <div className="body-mid crt col-span-1 bg-text rounded-r-4xl"></div> */}
                <div className="body-right bg-bone"></div>
            </div>
        </div>
    );
}

export default Overview;
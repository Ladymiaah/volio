export default function Footer() {
    return (
        <footer className="flex flex-col sm:flex-col md:flex-row lg:flex-row justify-between gap-6 bg-[#01091d] text-[#9ca4b0] py-10 px-6 sm:px-12 lg:px-20 ">
           
           <div >
            <h1 className="">Volio simplifies crypto management and gives <br/> user control</h1>
            <p className="text-sm mt-5">Follow us</p>
           </div>
           <div>
            <h1 className="text-sm">Benefits</h1>
            <p className="text-sm mt-3">How It Works</p>
           </div>
           <div >
            <h1> Downnload and Simplify!</h1>
            <p className="text-sm mt-3">Download Volio to easily manage, trade and secure <br/>
            your crypto — all in one app</p>
           </div>
        </footer>
    );
}
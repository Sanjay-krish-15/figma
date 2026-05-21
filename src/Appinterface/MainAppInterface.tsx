import AppInterface from "./AppInterface";
import DownloadAppNow from "./DownloadAppNow";

export default function MainAppInterfaceSection() {
  return (
    <section className="w-full max-w-full bg-white overflow-x-clip">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[72px] pt-[120px]">
        <AppInterface />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[136px] pt-[400px]">
        <DownloadAppNow />
      </div>
    </section>
  );
}
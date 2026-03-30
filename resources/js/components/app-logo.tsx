import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <img src = "https://image.made-in-china.com/202f0j00isWhKgAEAYum/Wholesale-Custom-Logo-Metal-Funny-Animal-Cat-Cute-Badge.webp" className="size-8 fill-current text-white dark:text-black" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    PENGADUAN SISWA
                </span>
            </div>
        </>
    );
}

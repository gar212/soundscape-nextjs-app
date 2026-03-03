export default function Footer() {
    return (
        <footer className="w-full border-t border-white/10 mt-20 py-8 text-center text-sm text-zinc-500">
            <div className="container mx-auto max-w-6xl px-6">
                © {new Date().getFullYear()} Soundscape. All rights reserved. Let the music play.
            </div>
        </footer>
    );
}

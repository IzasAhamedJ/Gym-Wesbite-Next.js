import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center font-bold">💪</div>
              <span className="text-xl font-bold">FitZone</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">Transform your body, transform your life.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#classes" className="hover:text-accent transition">
                  Classes
                </a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-accent transition">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#membership" className="hover:text-accent transition">
                  Membership
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-accent transition">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; 2025 FitZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

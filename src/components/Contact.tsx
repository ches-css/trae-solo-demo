import { Github, Twitter, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "#"
  },
  {
    name: "Twitter",
    icon: Twitter,
    url: "#"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "#"
  },
  {
    name: "Email",
    icon: Mail,
    url: "mailto:hello@example.com"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-light mb-16 text-center">
          联系我
        </h2>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            有项目想要合作的项目或者只是想打个招呼？我很乐意听到你的消息。
          </p>
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <a 
                  key={index}
                  href={link.url}
                  className="flex flex-col items-center gap-3 text-gray-600 hover:text-black transition-colors"
                >
                  <Icon className="w-8 h-8" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>
          <a 
            href="mailto:hello@example.com"
            className="inline-block px-12 py-4 bg-black text-white hover:bg-gray-800 transition-colors text-lg"
          >
            发送邮件
          </a>
        </div>
      </div>
    </section>
  );
}

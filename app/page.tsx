import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Users, BookOpen, Award, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">S</span>
              </div>
              <div>
                <h1 className="font-sans font-bold text-lg text-foreground">SMKN 1 DLANGGU</h1>
                <p className="text-xs text-muted-foreground">Sekolah Menengah Kejuruan</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#beranda" className="text-foreground hover:text-primary transition-colors font-serif">
                Beranda
              </a>
              <a href="#tentang" className="text-foreground hover:text-primary transition-colors font-serif">
                Tentang
              </a>
              <a href="#jurusan" className="text-foreground hover:text-primary transition-colors font-serif">
                Jurusan
              </a>
              <a href="#galeri" className="text-foreground hover:text-primary transition-colors font-serif">
                Galeri
              </a>
              <a href="#berita" className="text-foreground hover:text-primary transition-colors font-serif">
                Berita
              </a>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Kontak</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] bg-gradient-to-br from-primary via-primary/90 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge className="bg-white/20 text-white border-white/30 mb-6">Sekolah Unggulan</Badge>
              <h1 className="font-sans text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Membangun Generasi
                <span className="text-secondary"> Unggul</span> dan
                <span className="text-secondary"> Berkarakter</span>
              </h1>
              <p className="font-serif text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
                SMKN 1 DLANGGU adalah sekolah menengah kejuruan yang berkomitmen menghasilkan lulusan berkualitas dengan
                keahlian profesional dan karakter yang kuat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Daftar Sekarang
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                <img
                  src="/placeholder.svg?height=320&width=320"
                  alt="Kepala Sekolah SMKN 1 DLANGGU"
                  className="w-full h-full object-cover rounded-full border-4 border-white/30"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center p-6 border-primary/20">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
                <div className="text-sm text-muted-foreground font-serif">Siswa Aktif</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6 border-secondary/20">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-secondary mb-2">8</div>
                <div className="text-sm text-muted-foreground font-serif">Program Keahlian</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6 border-primary/20">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground font-serif">Tingkat Kelulusan</div>
              </CardContent>
            </Card>
            <Card className="text-center p-6 border-secondary/20">
              <CardContent className="p-0">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-secondary mb-2">25</div>
                <div className="text-sm text-muted-foreground font-serif">Tahun Berpengalaman</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4">Tentang SMKN 1 DLANGGU</h2>
            <p className="font-serif text-lg text-muted-foreground max-w-3xl mx-auto">
              Sekolah yang berkomitmen menghasilkan lulusan berkualitas dengan keahlian profesional dan karakter yang
              kuat untuk menghadapi tantangan dunia kerja dan industri.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-sans text-2xl font-bold text-foreground mb-6">Visi & Misi Sekolah</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-serif font-semibold text-primary mb-2">Visi</h4>
                  <p className="font-serif text-muted-foreground">
                    Menjadi sekolah menengah kejuruan yang unggul dalam menghasilkan lulusan berkarakter, kompeten, dan
                    siap kerja.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-primary mb-2">Misi</h4>
                  <ul className="font-serif text-muted-foreground space-y-2">
                    <li>• Menyelenggarakan pendidikan kejuruan yang berkualitas</li>
                    <li>• Mengembangkan kompetensi siswa sesuai kebutuhan industri</li>
                    <li>• Membentuk karakter siswa yang berakhlak mulia</li>
                    <li>• Membangun kemitraan dengan dunia usaha dan industri</li>
                  </ul>
                </div>
              </div>
              <Button className="mt-8 bg-primary hover:bg-primary/90">Selengkapnya</Button>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="Gedung SMKN 1 DLANGGU"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Academic Excellence Section */}
      <section className="py-20 bg-gradient-to-br from-secondary/10 to-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full"></div>
                <img
                  src="/placeholder.svg?height=320&width=320"
                  alt="Guru Berprestasi"
                  className="w-full h-full object-cover rounded-full border-4 border-white"
                />
              </div>
            </div>
            <div>
              <Badge className="bg-primary/10 text-primary border-primary/20 mb-6">Keunggulan Akademik</Badge>
              <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-6">
                Tenaga Pengajar Berkualitas dan Berpengalaman
              </h2>
              <p className="font-serif text-lg text-muted-foreground mb-8 leading-relaxed">
                Didukung oleh tenaga pengajar profesional yang berpengalaman dan berkomitmen tinggi dalam mengembangkan
                potensi siswa melalui pembelajaran yang inovatif dan praktis.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Guru bersertifikat profesional</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Metode pembelajaran modern dan praktis</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Fasilitas laboratorium lengkap</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="jurusan" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4">Program Keahlian</h2>
            <p className="font-serif text-lg text-muted-foreground max-w-3xl mx-auto">
              Berbagai program keahlian yang disesuaikan dengan kebutuhan industri dan perkembangan teknologi terkini.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-bold text-foreground mb-2">Kuliner</h3>
                    <Badge className="bg-primary/10 text-primary border-primary/20">Program Unggulan</Badge>
                  </div>
                </div>
                <p className="font-serif text-muted-foreground mb-4">
                  Program keahlian kuliner yang mengajarkan teknik memasak profesional, manajemen dapur, dan
                  kewirausahaan di bidang kuliner.
                </p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <img
                    src="/placeholder.svg?height=120&width=180"
                    alt="Praktik Kuliner"
                    className="w-full h-24 object-cover rounded"
                  />
                  <img
                    src="/placeholder.svg?height=120&width=180"
                    alt="Masakan Tradisional"
                    className="w-full h-24 object-cover rounded"
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent"
                >
                  Pelajari Program
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 border-secondary/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-bold text-foreground mb-2">Perhotelan</h3>
                    <Badge className="bg-secondary/10 text-secondary border-secondary/20">Terakreditasi A</Badge>
                  </div>
                </div>
                <p className="font-serif text-muted-foreground mb-4">
                  Program keahlian perhotelan yang mempersiapkan siswa menjadi profesional di industri hospitality
                  dengan standar internasional.
                </p>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <img
                    src="/placeholder.svg?height=120&width=180"
                    alt="Praktik Perhotelan"
                    className="w-full h-24 object-cover rounded"
                  />
                  <img
                    src="/placeholder.svg?height=120&width=180"
                    alt="Training Resepsionis"
                    className="w-full h-24 object-cover rounded"
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground bg-transparent"
                >
                  Pelajari Program
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Course Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-secondary/10 text-secondary border-secondary/20 mb-6">E-Learning Platform</Badge>
              <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-6">
                E-Course IPS Interaktif untuk Generasi Digital
              </h2>
              <p className="font-serif text-lg text-muted-foreground mb-8 leading-relaxed">
                Platform pembelajaran digital yang memungkinkan siswa mengakses materi pembelajaran kapan saja dan di
                mana saja dengan teknologi interaktif terdepan.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Akses 24/7 ke materi pembelajaran</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Video pembelajaran interaktif</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="font-serif text-muted-foreground">Quiz dan evaluasi online</span>
                </div>
              </div>
              <Button className="bg-secondary hover:bg-secondary/90">Mulai Belajar</Button>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=600"
                alt="E-Learning Platform"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeri" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4">Galeri Sekolah</h2>
            <p className="font-serif text-lg text-muted-foreground">Dokumentasi kegiatan dan fasilitas sekolah</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg group cursor-pointer">
                <img
                  src={`/placeholder.svg?height=300&width=300&query=Indonesian vocational school activity ${i}`}
                  alt={`Kegiatan Sekolah ${i}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Lihat Semua Galeri
            </Button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="berita" className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sans text-3xl md:text-4xl font-bold text-foreground mb-4">Berita Terbaru</h2>
            <p className="font-serif text-lg text-muted-foreground">
              Informasi dan pengumuman terkini dari SMKN 1 DLANGGU
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Prestasi Siswa dalam Kompetisi Kuliner Nasional",
                date: "15 Januari 2025",
                image: "culinary competition winners with trophies",
              },
              {
                title: "Kerjasama dengan Hotel Berbintang untuk Program Magang",
                date: "10 Januari 2025",
                image: "students in hotel internship program",
              },
              {
                title: "Workshop Teknologi Terbaru untuk Guru",
                date: "5 Januari 2025",
                image: "teachers attending technology workshop",
              },
            ].map((news, i) => (
              <Card key={i} className="group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <img
                    src={`/placeholder.svg?height=200&width=400&query=${news.image}`}
                    alt={news.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <div className="text-sm text-muted-foreground mb-2">{news.date}</div>
                    <h3 className="font-sans font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {news.title}
                    </h3>
                    <Button variant="ghost" className="p-0 h-auto text-secondary hover:text-secondary/80">
                      Baca Selengkapnya →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button className="bg-primary hover:bg-primary/90">Lihat Semua Berita</Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg">SMKN 1 DLANGGU</h3>
                  <p className="text-sm text-white/80">Sekolah Menengah Kejuruan</p>
                </div>
              </div>
              <p className="font-serif text-white/90 mb-4">
                Membangun generasi unggul dan berkarakter melalui pendidikan kejuruan berkualitas.
              </p>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Program Keahlian</h4>
              <ul className="font-serif space-y-2 text-white/90">
                <li>Kuliner</li>
                <li>Perhotelan</li>
                <li>Tata Busana</li>
                <li>Teknik Komputer</li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Tautan Cepat</h4>
              <ul className="font-serif space-y-2 text-white/90">
                <li>
                  <a href="#tentang" className="hover:text-white transition-colors">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#jurusan" className="hover:text-white transition-colors">
                    Program Keahlian
                  </a>
                </li>
                <li>
                  <a href="#galeri" className="hover:text-white transition-colors">
                    Galeri
                  </a>
                </li>
                <li>
                  <a href="#berita" className="hover:text-white transition-colors">
                    Berita
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-sans font-bold mb-4">Kontak</h4>
              <div className="font-serif space-y-3 text-white/90">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Jl. Pendidikan No. 123, Dlanggu</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">(0341) 123-4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">info@smkn1dlanggu.sch.id</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-12 pt-8 text-center">
            <p className="font-serif text-white/80">© 2025 SMKN 1 DLANGGU. Semua hak cipta dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

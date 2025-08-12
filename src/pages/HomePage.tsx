import React from 'react';
import { FileText, Palette, Download, Save, Zap, Users, Award, ChevronRight } from 'lucide-react';

interface HomePageProps {
  onCreateCV: () => void;
  hasExistingCV: boolean;
  onContinueCV: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onCreateCV, hasExistingCV, onContinueCV }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">CVGen Pro</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Créé avec ❤️ pour votre réussite</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6">
              Créez votre CV
              <span className="block text-blue-600">parfait en minutes</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Générateur de CV moderne et professionnel. Interface intuitive, templates élégants, 
              export PDF haute qualité. Démarquez-vous auprès des recruteurs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {hasExistingCV ? (
                <>
                  <button
                    onClick={onContinueCV}
                    className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-lg"
                  >
                    Reprendre mon CV
                    <ChevronRight className="ml-2 h-5 w-5" />
                  </button>
                  <button
                    onClick={onCreateCV}
                    className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-lg"
                  >
                    Nouveau CV
                    <FileText className="ml-2 h-5 w-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={onCreateCV}
                  className="inline-flex items-center px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-xl"
                >
                  Créer mon CV gratuitement
                  <ChevronRight className="ml-3 h-6 w-6" />
                </button>
              )}
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50K+</div>
                <div className="text-gray-600">CV créés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">4.9★</div>
                <div className="text-gray-600">Note utilisateur</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">95%</div>
                <div className="text-gray-600">Taux de satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12">
          <div className="w-72 h-72 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl opacity-60"></div>
        </div>
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12">
          <div className="w-72 h-72 bg-gradient-to-br from-green-100 to-blue-100 rounded-full blur-3xl opacity-60"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pourquoi choisir CVGen Pro ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tous les outils dont vous avez besoin pour créer un CV qui vous démarque
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Création rapide</h3>
              <p className="text-gray-600 leading-relaxed">
                Interface intuitive et formulaires intelligents pour créer votre CV en quelques minutes seulement.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Templates modernes</h3>
              <p className="text-gray-600 leading-relaxed">
                Choisissez parmi nos templates professionnels et personnalisez couleurs et polices à votre goût.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                <Download className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Export PDF parfait</h3>
              <p className="text-gray-600 leading-relaxed">
                Exportez votre CV en PDF haute qualité, prêt à être envoyé aux recruteurs.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-orange-600 rounded-xl flex items-center justify-center mb-6">
                <Save className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Sauvegarde auto</h3>
              <p className="text-gray-600 leading-relaxed">
                Vos données sont automatiquement sauvegardées. Reprenez votre travail à tout moment.
              </p>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl border border-teal-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Approuvé par les RH</h3>
              <p className="text-gray-600 leading-relaxed">
                Nos templates respectent les standards des recruteurs et augmentent vos chances d'être recruté.
              </p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl border border-pink-100 hover:shadow-lg transition-all duration-200">
              <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center mb-6">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">100% gratuit</h3>
              <p className="text-gray-600 leading-relaxed">
                Toutes les fonctionnalités essentielles sont gratuites. Pas d'abonnement ni de frais cachés.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            Prêt à décrocher votre emploi de rêve ?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Rejoignez les milliers de professionnels qui ont trouvé leur emploi idéal grâce à CVGen Pro
          </p>
          <button
            onClick={onCreateCV}
            className="inline-flex items-center px-10 py-5 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-xl hover:bg-gray-50"
          >
            Commencer maintenant
            <ChevronRight className="ml-3 h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FileText className="h-6 w-6" />
            <span className="text-lg font-semibold">CVGen Pro</span>
          </div>
          <p className="text-gray-400">
            © 2025 CVGen Pro. Créé avec passion pour votre réussite professionnelle.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
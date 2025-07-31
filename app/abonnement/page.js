'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';
import { CheckCircle, Mail, User, Phone, Image as ImageIcon } from 'lucide-react';

// Schéma de validation Yup
const schema = yup.object({
  nom: yup
    .string()
    .required('Le nom est obligatoire')
    .min(5, 'Le nom doit contenir au moins 5 caractères'),
  email: yup
    .string()
    .required('L\'email est obligatoire')
    .email('Veuillez entrer un email valide'),
  confirmationEmail: yup
    .string()
    .required('La confirmation de l\'email est obligatoire')
    .oneOf([yup.ref('email')], 'Les emails ne correspondent pas'),
  telephone: yup
    .string()
    .required('Le téléphone est obligatoire')
    .matches(/^[0-9]{8}$/, 'Le téléphone doit contenir exactement 8 chiffres'),
  photo: yup
    .mixed()
    .required('La photo est obligatoire')
    .test('fileType', 'Seuls les fichiers JPG et JPEG sont acceptés', (value) => {
      if (!value || !value[0]) return false;
      return ['image/jpeg', 'image/jpg'].includes(value[0].type);
    }),
  conditionsGenerales: yup
    .boolean()
    .required('Vous devez accepter les conditions générales')
    .oneOf([true], 'Vous devez accepter les conditions générales'),
});

export default function Abonnement() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      // Simulation de l'envoi
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Données du formulaire:', data);
      setIsSubmitted(true);
      reset();
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl p-8 text-center animate-fade-in">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-inter font-bold text-gray-900 mb-4">
            Inscription réussie !
          </h2>
          <p className="text-gray-600 font-merriweather mb-6">
            Merci de vous être abonné à notre newsletter. Vous recevrez bientôt nos dernières nouveautés !
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-300 font-opensans"
          >
            Nouveau formulaire
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-inter font-bold text-gray-900 mb-4">
            Abonnement Newsletter
          </h1>
          <p className="text-xl text-gray-600 font-merriweather">
            Rejoignez notre communauté de lecteurs et ne manquez aucune nouveauté
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-xl p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Nom */}
<div>
  <label htmlFor="nom" className="block text-sm font-opensans font-medium text-gray-700 mb-2">
    <User className="inline h-4 w-4 mr-2" />
    Nom complet *
  </label>
  <input
    type="text"
    id="nom"
    {...register('nom', {
      required: 'Le nom est requis',
      validate: (value) =>
        /^[^\d]+$/.test(value) || 'Le nom ne doit pas contenir de chiffres'
    })}
    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-merriweather ${
      errors.nom ? 'border-red-500' : 'border-gray-300'
    }`}
    placeholder="Entrez votre nom complet"
  />
  {errors.nom && (
    <p className="mt-1 text-sm text-red-600 font-opensans">{errors.nom.message}</p>
  )}
</div>


            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-opensans font-medium text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-2" />
                Email *
              </label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-merriweather ${
                  errors.email ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="votre.email@exemple.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600 font-opensans">{errors.email.message}</p>
              )}
            </div>

            {/* Confirmation Email */}
            <div>
              <label htmlFor="confirmationEmail" className="block text-sm font-opensans font-medium text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-2" />
                Confirmation de l'email *
              </label>
              <input
                type="email"
                id="confirmationEmail"
                {...register('confirmationEmail')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-merriweather ${
                  errors.confirmationEmail ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Confirmez votre email"
              />
              {errors.confirmationEmail && (
                <p className="mt-1 text-sm text-red-600 font-opensans">{errors.confirmationEmail.message}</p>
              )}
            </div>

            {/* Téléphone */}
            <div>
              <label htmlFor="telephone" className="block text-sm font-opensans font-medium text-gray-700 mb-2">
                <Phone className="inline h-4 w-4 mr-2" />
                Téléphone *
              </label>
              <input
                type="tel"
                id="telephone"
                {...register('telephone')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-merriweather ${
                  errors.telephone ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="12345678"
              />
              {errors.telephone && (
                <p className="mt-1 text-sm text-red-600 font-opensans">{errors.telephone.message}</p>
              )}
            </div>

            {/* Photo */}
            <div>
              <label htmlFor="photo" className="block text-sm font-opensans font-medium text-gray-700 mb-2">
                <ImageIcon className="inline h-4 w-4 mr-2" />
                Photo de profil *
              </label>
              <input
                type="file"
                id="photo"
                accept=".jpg,.jpeg"
                {...register('photo')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent font-merriweather ${
                  errors.photo ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              <p className="mt-1 text-sm text-gray-500 font-opensans">
                Formats acceptés : JPG, JPEG uniquement
              </p>
              {errors.photo && (
                <p className="mt-1 text-sm text-red-600 font-opensans">{errors.photo.message}</p>
              )}
            </div>

            {/* Conditions générales */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="conditionsGenerales"
                {...register('conditionsGenerales')}
                className={`mt-1 h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded ${
                  errors.conditionsGenerales ? 'border-red-500' : ''
                }`}
              />
              <label htmlFor="conditionsGenerales" className="ml-3 text-sm font-opensans text-gray-700">
                J'accepte les conditions générales d'utilisation et la politique de confidentialité *
              </label>
            </div>
            {errors.conditionsGenerales && (
              <p className="text-sm text-red-600 font-opensans">{errors.conditionsGenerales.message}</p>
            )}

            {/* Bouton de soumission */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-primary text-white py-3 px-6 rounded-lg font-opensans font-medium transition-all duration-300 ${
                isSubmitting
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-primary-700 hover:shadow-lg'
              }`}
            >
              {isSubmitting ? 'Inscription en cours...' : 'S\'abonner à la newsletter'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
# Pages intérieures, version 2 (après retours)
ICON = {
 'spirituel': '<path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
 'accompagnement': '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 20c0-3 2.5-5 5-5s5 2 5 5"/><path d="M13.5 15.5c1-.7 2-1 3-1 2.3 0 4.5 1.8 4.5 4.5"/>',
 'priere': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 'lives': '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
 'medias': '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/>',
 'communication': '<path d="M4 10v4h3l7 4V6L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
 'administration': '<path d="M4 7h6l2 2h8v10H4z"/>',
 'coeur': '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 'cadenas': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 'horloge': '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
 'oreille': '<path d="M8 15c0-6 1-9 5-9s5 3 5 6c0 4-4 4-4 7a3 3 0 0 1-6 0"/>',
 'eglise': '<path d="M12 3v4M10 5h4"/><path d="M6 21V11l6-4 6 4v10"/><path d="M10 21v-4h4v4"/>',
 'personne': '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>',
 'calendrier': '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 'diplome': '<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
 'carte': '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
 'video': '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
 'diffuser': '<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
 'former': '<path d="M3 9l9-4 9 4-9 4z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
}
def ic(name):
    return f'<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICON[name]}</svg></span>'

POLES = [
 ('spirituel', 'Spirituel', "Veille sur l'enseignement biblique et la vie de prière de l'équipe."),
 ('accompagnement', 'Accompagnement', 'Recrute, forme et soutient les conseillers tout au long de l\'année.'),
 ('priere', 'Prière et louange', 'Porte chaque semaine le projet et les personnes accompagnées.'),
 ('lives', 'Événements et lives', 'Prépare, anime et réalise les directs.'),
 ('medias', 'Médias et digital', 'Écrit, tourne et monte les vidéos ; gère les outils en ligne.'),
 ('communication', 'Communication', 'Fait connaître ICHTUS aux églises et sur les réseaux sociaux.'),
 ('administration', 'Administration', "Gère l'association, les dons et la protection des données."),
]

def poles_cards(key='accompagnement'):
    return '<ul class="pole-cards">' + ''.join(
        f'<li class="{"pole-key" if k == key else ""}">{ic(k)}<h3>{t}</h3><p>{d}</p></li>' for k, t, d in POLES) + '</ul>'

# ---------- NOTRE VISION ----------
vision = '''
<section class="phero phero-story"><div class="wrap">
  <p class="eyebrow">Notre vision · accompagnement spirituel en ligne</p>
  <h1>Personne ne devrait rester seul avec ses questions sur Dieu</h1>
  <p class="lead">Imagine. Il est 23 h. Sur son téléphone, quelqu'un tombe sur une vidéo qui parle de Jésus. Quelque chose le touche. Il a mille questions… et personne à qui les poser. ICHTUS existe pour ce moment-là.</p>
</div></section>

<section class="block reveal"><div class="wrap two">
  <div>
    <p class="eyebrow">Le constat</p>
    <h2>Découvrir l'Évangile en ligne, puis rester seul</h2>
    <p>Chaque jour, des vidéos chrétiennes touchent des personnes qui n'ont jamais mis les pieds dans une église. Mais après la vidéo, que se passe-t-il ? Les questions restent, et pousser la porte d'une église inconnue intimide.</p>
    <p>Le contenu ne suffit pas. Ce qui change une vie, c'est une relation : quelqu'un qui écoute, qui répond, qui marche à côté.</p>
  </div>
  <div class="quote"><p>« Allez, faites de toutes les nations des disciples… et enseignez-leur à observer tout ce que je vous ai prescrit. »</p><p class="quote-ref">Matthieu 28:19-20</p></div>
</div></section>

<section class="block block-white reveal"><div class="wrap">
  <p class="eyebrow">Notre réponse</p>
  <h2>Un chemin en quatre étapes, du premier clic à l'église locale</h2>
  <p class="section-lead">ICHTUS est une communauté qui a pour but de faire des disciples, comme Jésus l'a confié à son Église. Le chemin est pensé pour quelqu'un qui n'a jamais ouvert une Bible. ICHTUS commence sur la Côte d'Azur, main dans la main avec les églises locales, avant de s'ouvrir à toute la France.</p>
  <ol class="steps steps-4">
    <li><span class="step-n">1</span><h3>Elle découvre</h3><p>Une vidéo courte la touche sur une question qu'elle se pose.</p></li>
    <li><span class="step-n">2</span><h3>Elle rencontre</h3><p>Elle rejoint un live et pose ses questions en direct.</p></li>
    <li><span class="step-n">3</span><h3>Elle grandit</h3><p>Un conseiller la prend par la main : pendant un an, elle grandit et devient disciple.</p></li>
    <li class="step-key"><span class="step-n">4</span><h3>Elle s'enracine</h3><p>Elle est orientée vers une église locale pour continuer sa route.</p></li>
  </ol>
</div></section>

<section class="block reveal"><div class="wrap">
  <h2>Ce qui rend ICHTUS différent</h2>
  <ul class="diff">
    <li>''' + ic('personne') + '''<h3>Une vraie personne</h3><p>Pas un robot ni une simple vidéo : un conseiller qui connaît son prénom et son histoire.</p></li>
    <li>''' + ic('calendrier') + '''<h3>Pendant un an</h3><p>Un appel par semaine les six premiers mois, puis toutes les deux semaines : le temps que la foi prenne racine.</p></li>
    <li>''' + ic('diplome') + '''<h3>Des conseillers formés</h3><p>Avant son premier accompagnement, chaque conseiller suit de courtes vidéos de formation, puis un entretien.</p></li>
    <li>''' + ic('eglise') + '''<h3>Le lien avec l'église locale</h3><p>ICHTUS ne remplace pas l'église : il y conduit, avec des églises partenaires.</p></li>
  </ul>
</div></section>

<section class="block block-dark reveal"><div class="wrap">
  <h2>Nos engagements envers chaque personne</h2>
  <ul class="engage">
    <li>''' + ic('cadenas') + '''<h3>La confidentialité</h3><p>Ce qui est partagé reste entre la personne et son conseiller.</p></li>
    <li>''' + ic('horloge') + '''<h3>Le respect de son rythme</h3><p>Aucune pression : chacun avance à son pas, et peut s'arrêter quand il le souhaite.</p></li>
    <li>''' + ic('oreille') + '''<h3>Une écoute sans jugement</h3><p>Toutes les questions sont bienvenues, même les plus difficiles.</p></li>
    <li>''' + ic('carte') + '''<h3>Une église près de chez elle</h3><p>Quand elle est prête, nous l'orientons vers une église locale qui l'accueillera.</p></li>
  </ul>
</div></section>

<section class="block reveal"><div class="wrap two">
  <div class="name-art">''' + '@@LOGO@@' + '''</div>
  <div><h2>Pourquoi « ICHTUS » ?</h2><p>ΙΧΘΥΣ, « poisson » en grec, était le signe de reconnaissance des premiers chrétiens. Ses lettres forment une confession de foi : Jésus-Christ, Fils de Dieu, Sauveur.</p><p>Notre logo reprend ce poisson et le transforme en ampoule : la lumière qui s'allume quand on rencontre le Christ. La barre au centre rappelle la lettre thêta, au cœur du mot grec.</p></div>
</div></section>

<section class="block block-white reveal"><div class="wrap">
  <h2>Sept pôles pour porter le projet</h2>
  <p class="section-lead">Chacun sert selon ses dons et son temps. Tous travaillent ensemble.</p>
  ''' + poles_cards() + '''
  <div class="two-roles">
    <div class="role role-main"><p class="tag">Engagement d'un an</p><h3>Conseiller</h3><p>Il accompagne une personne pendant un an. C'est un engagement fort, préparé par une formation et soutenu par le pôle accompagnement.</p></div>
    <div class="role"><p class="tag tag-soft">Selon ton temps</p><h3>Bénévole dans un pôle</h3><p>Prière, médias, communication, événements… Tu donnes le temps que tu peux, sans accompagner personne individuellement.</p></div>
  </div>
  <div class="ctas"><a class="btn" href="benevole.html">Je rejoins l'aventure</a></div>
</div></section>
'''

# ---------- DEVENIR BENEVOLE ----------
def role_card(val, title, sub, k, checked=False, key=False):
    return f'<label class="pick{" pick-key" if key else ""}"><input type="radio" name="role" value="{val}" required{" checked" if checked else ""}>{ic(k)}<span class="pick-t">{title}</span><span class="pick-s">{sub}</span></label>'

benevole = '''
<section class="phero phero-art-on"><div class="wrap">
  <div class="phero-art bulb-loop" aria-hidden="true"><span class="bulb-glow"></span>''' + logo('logo-anim', 'Logo ICHTUS') + '''</div>
  <p class="eyebrow">Bénévolat chrétien</p>
  <h1>Deviens bénévole : une personne t'attend</h1>
  <p class="lead">ICHTUS cherche ses premiers conseillers et des bénévoles dans sept pôles pour être prêts le jour du lancement, le 7 mars 2027. Il y a deux façons de s'engager : choisis celle qui te ressemble.</p>
</div></section>

<section class="block reveal"><div class="wrap">
  <div class="two-roles two-roles-top">
    <div class="role role-main"><p class="tag">Engagement d'un an</p><h3>Devenir conseiller</h3><p>Tu accompagnes une personne en ligne pendant un an : tu l'écoutes, tu réponds à ses questions, tu découvres l'Évangile avec elle et tu l'aides à trouver une église.</p>
      <ul class="checks checks-light"><li>Les six premiers mois : un appel par semaine</li><li>De six à douze mois : un appel toutes les deux semaines</li><li>Une formation avant de commencer : de courtes vidéos, puis un entretien</li><li>Le soutien du pôle accompagnement tout au long de l'année</li></ul>
      <p class="role-who"><b>Qui peut devenir conseiller ?</b> Un chrétien qui vit sa foi, membre d'une église locale, qui aime écouter et encourager.</p></div>
    <div class="role"><p class="tag tag-soft">Selon ton temps</p><h3>Servir dans un pôle</h3><p>Tu veux aider sans accompagner quelqu'un pendant un an ? Rejoins un pôle : prière, médias, communication, événements, administration… Tu donnes le temps que tu peux.</p></div>
  </div>
</div></section>

<section class="parcours reveal"><div class="wrap">
  <h2>Comment ça se passe</h2>
  <ol class="steps steps-4">
    <li><span class="step-n">1</span><h3>Je m'inscris</h3><p>Trois petites étapes, deux minutes.</p></li>
    <li><span class="step-n">2</span><h3>On m'appelle</h3><p>Pour faire connaissance et trouver ma place.</p></li>
    <li><span class="step-n">3</span><h3>Je suis formé</h3><p>Avant le lancement.</p></li>
    <li class="step-key"><span class="step-n">4</span><h3>Je commence</h3><p>Le jour J, avec toute l'équipe.</p></li>
  </ol>
</div></section>

<section class="block reveal" id="inscription"><div class="wrap form-wrap">
  <h2>Je m'inscris comme bénévole</h2>
  <form class="form wizard" action="#" data-demo novalidate>
    <ol class="wz-steps" aria-hidden="true"><li class="on">Mes coordonnées</li><li>Comment je veux servir</li><li>Mes disponibilités</li></ol>
    <fieldset class="wz" data-step="1">
      <legend>1. Mes coordonnées</legend>
      <div class="row"><label>Prénom<input name="prenom" autocomplete="given-name" required></label><label>Nom<input name="nom" autocomplete="family-name" required></label></div>
      <div class="row"><label>E-mail<input type="email" name="email" autocomplete="email" required></label><label>Téléphone<input type="tel" name="tel" autocomplete="tel" required></label></div>
      <label>Ville<input name="ville" autocomplete="address-level2"></label>
      <div class="wz-nav"><button class="btn wz-next" type="button">Continuer</button></div>
    </fieldset>
    <fieldset class="wz" data-step="2">
      <legend>2. Comment je veux servir</legend>
      <div class="picks">
        ''' + role_card('Conseiller', 'Conseiller', 'Accompagner une personne pendant un an', 'accompagnement', key=True) + '''
        ''' + role_card('Prière et louange', 'Prière et louange', 'Prier pour les personnes et le projet', 'priere') + '''
        ''' + role_card('Événements et lives', 'Événements et lives', 'Animer ou préparer les directs', 'lives') + '''
        ''' + role_card('Médias et digital', 'Médias et digital', 'Tourner, monter, créer', 'medias') + '''
        ''' + role_card('Communication', 'Communication', 'Faire connaître ICHTUS', 'communication') + '''
        ''' + role_card('Spirituel', 'Spirituel', "Enseigner, veiller sur l'équipe", 'spirituel') + '''
        ''' + role_card('Administration', 'Administration', 'Gérer, organiser, compter', 'administration') + '''
        ''' + role_card('Je ne sais pas encore', 'Je ne sais pas encore', "On en parlera ensemble", 'coeur') + '''
      </div>
      <div class="wz-nav"><button class="btn btn-ghost wz-prev" type="button">Retour</button><button class="btn wz-next" type="button">Continuer</button></div>
    </fieldset>
    <fieldset class="wz" data-step="3">
      <legend>3. Mes disponibilités et ma motivation</legend>
      <label>Mes disponibilités<input name="dispo" placeholder="Par exemple : 2 heures par semaine, le soir"></label>
      <div class="optional">
        <p class="opt-k">Facultatif</p>
        <label>Mon église<input name="eglise" data-sensitive></label>
        <label>Ce qui me motive<textarea name="motivation" rows="4" data-sensitive></textarea></label>
      </div>
      <input class="hp" type="text" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="consent"><input type="checkbox" name="ok-contact" required> J'accepte qu'ICHTUS utilise mes coordonnées pour me recontacter au sujet du bénévolat.</label>
      <label class="consent" id="consent-sensitive"><input type="checkbox" name="ok-sensible"> Si je renseigne mon église ou ma motivation, j'accepte expressément que ces informations, qui peuvent révéler mes convictions religieuses, soient utilisées uniquement pour organiser mon bénévolat.</label>
      <div class="wz-nav"><button class="btn btn-ghost wz-prev" type="button">Retour</button><button class="btn" type="submit">J'envoie mon inscription</button></div>
    </fieldset>
  </form>
</div></section>
'''

# ---------- DEVENIR AMBASSADEUR ----------
ambassadeur = '''
<section class="phero"><div class="wrap">
  <p class="eyebrow">Faire un don</p>
  <h1>Deviens ambassadeur : soutiens l'évangélisation en ligne</h1>
  <p class="lead">30 € permettent d'atteindre une personne et de l'accompagner vers Jésus. Ton don, ponctuel ou mensuel, prépare le lancement sur la Côte d'Azur et fait vivre ICHTUS ensuite.</p>
</div></section>

<section class="block reveal"><div class="wrap two">
  <div class="don">
    <h2>Je choisis mon don</h2>
    <div class="don-toggle" role="radiogroup" aria-label="Fréquence du don">
      <label><input type="radio" name="freq" checked> Chaque mois</label>
      <label><input type="radio" name="freq"> Une fois</label>
    </div>
    <div class="don-amounts" role="radiogroup" aria-label="Montant du don">
      <label><input type="radio" name="amt" data-note="Un coup de pouce régulier, qui nous aide à prévoir."><span>10 €</span></label>
      <label><input type="radio" name="amt" checked data-note="Une personne atteinte et accompagnée chaque mois : la publicité, le kit de l'Évangile et les outils de l'accompagnement."><span>30 €</span></label>
      <label><input type="radio" name="amt" data-note="Deux personnes atteintes et accompagnées chaque mois."><span>60 €</span></label>
      <label><input type="radio" name="amt" data-note="Chaque montant compte, du plus petit au plus grand."><span>Autre</span></label>
    </div>
    <p class="don-note" id="don-note">Une personne atteinte et accompagnée chaque mois : la publicité, le kit de l'Évangile et les outils de l'accompagnement.</p>
    <a class="btn" href="#" data-demo-link>Je donne avec HelloAsso</a>
  </div>
  <div>
    <h2>Ce que couvrent 30 €</h2>
    <ul class="contrib">
      <li>''' + ic('diffuser') + '''<div><h3>La publicité pour l'atteindre</h3><p>Faire apparaître nos vidéos là où la personne cherche.</p></div></li>
      <li>''' + ic('spirituel') + '''<div><h3>Le kit d'envoi de l'Évangile</h3><p>L'Évangile et son kit, envoyés à la personne qui souhaite le recevoir.</p></div></li>
      <li>''' + ic('accompagnement') + '''<div><h3>Les outils de l'accompagnement</h3><p>Ce dont le conseiller a besoin pour l'accompagner pendant un an.</p></div></li>
    </ul>
    <div class="examples"><p class="opt-k">Le don mensuel, concrètement</p>
      <p><b>30 € par mois</b> : une personne atteinte et accompagnée chaque mois</p>
      <p><b>60 € par mois</b> : deux personnes</p>
      <p><b>90 € par mois</b> : trois personnes</p></div>
  </div>
</div></section>

<section class="block block-white reveal"><div class="wrap">
  <h2>Donner en toute confiance</h2>
  <ul class="trust">
    <li><h3>Paiement sécurisé</h3><p>Les dons passent par HelloAsso, plateforme française dédiée aux associations. ICHTUS ne voit jamais tes coordonnées bancaires.</p></li>
    <li><h3>Mensuel ou ponctuel</h3><p>Le don mensuel peut être modifié ou arrêté à tout moment, sans justification.</p></li>
    <li><h3>Destination des fonds</h3><p>Chaque euro sert le projet ICHTUS : contenus, diffusion, formation et accompagnement.</p></li>
    <li><h3>Reçu fiscal</h3><p>L'association est en cours de création. Elle ne délivre pas encore de reçu fiscal ouvrant droit à une réduction d'impôt : nous te dirons clairement si et quand cela deviendra possible.</p></li>
  </ul>
</div></section>

<section class="block reveal"><div class="wrap">
  <h2>D'autres façons de soutenir</h2>
  <div class="actus-list">
    <article><h3>Prier</h3><p>Reçois chaque mois les sujets de prière du projet.</p><a class="link" href="actualites.html#priere">Les sujets de prière</a></article>
    <article><h3>En parler</h3><p>Présente ICHTUS à ton église ou à ton groupe de maison.</p><a class="link" href="contact.html">Nous contacter</a></article>
    <article><h3>Devenir partenaire</h3><p>Ton église peut relayer les vidéos et accueillir les personnes accompagnées.</p><a class="link" href="contact.html">Les partenariats</a></article>
  </div>
</div></section>
'''

# ---------- ACTUALITES ----------
ARTICLES = [
 dict(slug='article-ichtus-trouve-son-visage', cat='Vie du projet', date='5 décembre 2026', iso='2026-12-05', cover='cover-logo',
      title="ICHTUS a trouvé son visage", chapo="Un poisson qui devient ampoule : l'histoire du logo et de ses couleurs.",
      body=["Pour représenter ICHTUS, nous voulions un signe simple, joyeux, qui parle d'abord à celles et ceux qui ne connaissent pas encore Jésus. Après de nombreuses pistes, un dessin s'est imposé : l'ichthys, le poisson des premiers chrétiens, transformé en ampoule.",
            "Au premier regard, on voit une lumière qui s'allume. Au deuxième, on découvre le poisson : la tête en haut, la queue croisée en bas. La barre au centre rappelle la lettre thêta, au cœur du mot grec ΙΧΘΥΣ.",
            "Deux familles de couleurs l'habillent : violet et cyan pour le Projet ICHTUS, le site des chrétiens qui portent l'aventure ; bleu nuit pour la Communauté ICHTUS, le site des personnes accompagnées. Le jaune de la lumière, lui, est partout."]),
 dict(slug='article-compte-a-rebours', cat='Vie du projet', date='7 décembre 2026', iso='2026-12-07', cover='cover-lancement',
      title="Le compte à rebours est lancé", chapo="Rendez-vous le 7 mars 2027 pour le lancement officiel sur la Côte d'Azur.",
      body=["La date est fixée : ICHTUS sera officiellement lancé le 7 mars 2027, d'abord sur la Côte d'Azur, avec les églises des Alpes-Maritimes et du Var.",
            "D'ici là, plusieurs étapes nous attendent : finaliser la déclaration de l'association, recruter et former les premiers conseillers, tourner les premières vidéos et préparer le premier live.",
            "Tu peux suivre chaque étape sur ce journal de bord, et recevoir les nouvelles une fois par mois en t'inscrivant à la newsletter."]),
 dict(slug='article-premiers-conseillers', cat='Bénévolat', date='7 décembre 2026', iso='2026-12-07', cover='cover-conseillers',
      title="Nous cherchons nos premiers conseillers", chapo="Ce que fait un conseiller, l'engagement que cela représente et la formation prévue.",
      body=["Le conseiller est le cœur d'ICHTUS. Pendant un an, il accompagne en ligne une personne qui a découvert l'Évangile : il l'écoute, répond à ses questions, lit la Bible avec elle et l'aide à trouver une église.",
            "Le rythme est clair : un appel par semaine pendant les six premiers mois, puis un appel toutes les deux semaines jusqu'à la fin de l'année. Avant son premier accompagnement, chaque conseiller est formé par de courtes vidéos, puis un entretien.", "Qui peut devenir conseiller ? Un chrétien qui vit sa foi, membre d'une église locale, qui aime écouter et encourager.",
            "Tu n'es pas prêt pour un an ? Il y a d'autres façons de servir, dans les pôles prière, médias, communication, événements ou administration."]),
]
COVERS = {
 'cover-logo': ('#6D4AFF', '#22C3E6'),
 'cover-lancement': ('#16132B', '#FFC531'),
 'cover-conseillers': ('#22C3E6', '#6D4AFF'),
}

def share(url_rel, title):
    return f'''<div class="share" data-title="{title}"><p class="share-k">Partager</p>
<a class="sh" data-net="whatsapp" href="#">WhatsApp</a><a class="sh" data-net="facebook" href="#">Facebook</a><a class="sh" data-net="linkedin" href="#">LinkedIn</a><button class="sh" type="button" data-net="copy">Copier le lien</button></div>'''

def post_card(a, featured=False):
    cls = 'post-card post-feat' if featured else 'post-card'
    return f'''<article class="{cls}" data-cat="{a['cat']}">
  <a class="pc-img" href="{a['slug']}.html" tabindex="-1" aria-hidden="true"><img src="img/{a['cover']}.svg" alt="" width="1200" height="630" loading="lazy"></a>
  <div class="pc-body"><p class="meta"><span class="cat">{a['cat']}</span> · <time datetime="{a['iso']}">{a['date']}</time></p>
  <h3><a href="{a['slug']}.html">{a['title']}</a></h3><p>{a['chapo']}</p><a class="link" href="{a['slug']}.html">Lire l'article</a></div>
</article>'''

actualites = '''
<section class="phero"><div class="wrap">
  <p class="eyebrow">Actualités</p>
  <h1>Le journal de bord du Projet ICHTUS</h1>
  <p class="lead">Les coulisses du projet jusqu'au lancement officiel du 7 mars 2027 : les avancées, les rencontres, les préparatifs, et les sujets de prière du mois.</p>
</div></section>

<section class="block reveal"><div class="wrap">
  <div class="chips" role="group" aria-label="Filtrer par catégorie">
    <button class="chip on" type="button" data-f="">Tout</button>
    <button class="chip" type="button" data-f="Vie du projet">Vie du projet</button>
    <button class="chip" type="button" data-f="Témoignages et rencontres">Témoignages et rencontres</button>
    <button class="chip" type="button" data-f="Bénévolat">Bénévolat</button>
    <a class="chip" href="#priere">Sujets de prière</a>
  </div>
  <div class="posts-grid">''' + post_card(ARTICLES[1], True) + post_card(ARTICLES[0]) + post_card(ARTICLES[2]) + '''
    <p class="empty" hidden>Les premiers témoignages arriveront avec les premières rencontres. Reviens bientôt !</p>
  </div>
</div></section>

<section class="block block-violet reveal" id="priere"><div class="wrap two">
  <div><p class="eyebrow eyebrow-light">Mis à jour chaque mois</p><h2>Sujets de prière de décembre</h2><p>Merci de porter le projet avec nous ce mois-ci. Tu peux recevoir les sujets de prière chaque mois par e-mail.</p></div>
  <ul class="checks checks-light">
    <li>Pour les premiers conseillers que Dieu appelle</li>
    <li>Pour la déclaration de l'association</li>
    <li>Pour les personnes qui verront les premières vidéos</li>
    <li>Pour l'unité de l'équipe</li>
  </ul>
</div></section>
'''

def article_page(a):
    others = [x for x in ARTICLES if x is not a]
    paras = ''.join(f'<p>{p}</p>' for p in a['body'])
    return f'''
<article class="article">
  <header class="wrap art-head">
    <p class="meta"><a href="actualites.html">Actualités</a> · <span class="cat">{a['cat']}</span> · <time datetime="{a['iso']}">{a['date']}</time></p>
    <h1>{a['title']}</h1>
    <p class="lead">{a['chapo']}</p>
  </header>
  <div class="wrap art-cover"><img src="img/{a['cover']}.svg" alt="" width="1200" height="630" fetchpriority="high"></div>
  <div class="wrap art-body">{paras}{share(a['slug'], a['title'])}</div>
</article>
<section class="block block-white"><div class="wrap">
  <h2>À lire aussi</h2>
  <div class="posts-grid posts-2">{''.join(post_card(x) for x in others)}</div>
</div></section>
'''

# ---------- CONTACT ----------
contact = '''
<section class="phero"><div class="wrap">
  <p class="eyebrow">Partenaires et contact</p>
  <h1>Églises de la Côte d'Azur : évangélisons ensemble</h1>
  <p class="lead">ICHTUS ne remplace pas l'église locale, il y conduit. Pour le lancement, nous cherchons des églises partenaires dans les Alpes-Maritimes et le Var.</p>
</div></section>

<section class="block reveal"><div class="wrap">
  <h2>Ce qu'un partenariat change</h2>
  <ul class="diff diff-3">
    <li>''' + ic('diffuser') + '''<h3>Relayer</h3><p>Votre église partage les vidéos et les lives auprès de ses membres et de leurs proches.</p></li>
    <li>''' + ic('accompagnement') + '''<h3>Envoyer des bénévoles</h3><p>Des membres deviennent conseillers ou rejoignent un pôle, formés par ICHTUS.</p></li>
    <li>''' + ic('eglise') + '''<h3>Accueillir</h3><p>Les personnes accompagnées près de chez vous vous sont confiées quand elles sont prêtes.</p></li>
  </ul>
</div></section>

<section class="block block-white reveal" id="formulaire"><div class="wrap form-wrap">
  <h2>Nous écrire</h2>
  <div class="tabs" role="tablist" aria-label="Type de demande">
    <button class="tab on" type="button" role="tab" aria-selected="true" data-mode="partner">Je représente une église ou une organisation</button>
    <button class="tab" type="button" role="tab" aria-selected="false" data-mode="person">Je suis un particulier</button>
  </div>
  <form class="form" action="#" data-demo>
    <div class="partner-only">
      <div class="row"><label>Église ou organisation<input name="organisation" autocomplete="organization"></label><label>Ville<input name="ville" autocomplete="address-level2"></label></div>
      <div class="row"><label>Votre nom<input name="nom" autocomplete="name" required></label><label>Votre fonction<input name="fonction" placeholder="Pasteur, responsable jeunesse…" autocomplete="organization-title"></label></div>
      <label>Type de partenariat souhaité
        <select name="partenariat"><option>Relayer les vidéos et les lives</option><option>Envoyer des bénévoles</option><option>Accueillir des personnes accompagnées</option><option>Plusieurs de ces formes</option><option>Je souhaite d'abord en savoir plus</option></select></label>
    </div>
    <div class="person-only" hidden>
      <label>Votre nom<input name="nom-p" autocomplete="name"></label>
      <label>Objet<select name="objet"><option>Bénévolat</option><option>Don</option><option>Presse</option><option>Je me pose des questions sur la foi</option><option>Autre</option></select></label>
    </div>
    <div class="row"><label>E-mail<input type="email" name="email" autocomplete="email" required></label><label>Téléphone <span class="opt">(facultatif)</span><input type="tel" name="tel" autocomplete="tel"></label></div>
    <label>Message<textarea name="message" rows="5" required></textarea></label>
    <input class="hp" type="text" name="site" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="consent"><input type="checkbox" required> J'accepte qu'ICHTUS utilise ces informations pour me répondre.</label>
    <button class="btn" type="submit">J'envoie</button>
  </form>
</div></section>
'''

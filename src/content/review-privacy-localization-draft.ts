// Translation-only draft; controller details are not stored in this file.
export function reviewPrivacyLocalizationDraft(controllerDetails: string) {
  return {
  fr: {controller: `Responsable du traitement : ${controllerDetails} (Géorgie).`, retention: "Les avis en attente et rejetés sont conservés jusqu’à 30 jours après l’envoi ; les avis publiés jusqu’à 24 mois à compter de la publication (UTC), sauf retrait préalable du consentement. Pour retirer votre consentement et demander la suppression, contactez le responsable. Après expiration, l’avis n’est plus public ; un processus quotidien de rétention supprime les données."},
  ja: {controller: `データ管理者：${controllerDetails}（ジョージア）。`, retention: "審査待ちおよび却下されたレビューは投稿から最長30日間、公開レビューは公開日（UTC）から最長24か月間保存します。ただし投稿者が先に同意を撤回した場合はこの限りではありません。同意の撤回や削除の申し出は管理者へご連絡ください。期限後は非公開となり、毎日の保存期間管理処理でデータを削除します。"},
  zh: {controller: `数据控制者：${controllerDetails}（格鲁吉亚）。`, retention: "待审核及被拒绝的评价自提交起最多保留30天；已发布评价自发布日期（UTC）起最多保留24个月，除非作者提前撤回同意。撤回同意或请求删除请联系数据控制者。到期后评价不再公开；每日保留期限处理流程会删除数据。"},
  };
}

<?php
// エラーレポートを有効にする（開発環境のみ）
// error_reporting(E_ALL);
// ini_set('display_errors', 1);

// メール送信先
$to_email = 'y.saito@dx-incubation.com';

// フォームデータの取得とサニタイズ
$name = isset($_POST['name']) ? htmlspecialchars(strip_tags(trim($_POST['name'])), ENT_QUOTES, 'UTF-8') : '';
$company = isset($_POST['company']) ? htmlspecialchars(strip_tags(trim($_POST['company'])), ENT_QUOTES, 'UTF-8') : '';
$email = isset($_POST['email']) ? filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL) : '';
$phone = isset($_POST['phone']) ? htmlspecialchars(strip_tags(trim($_POST['phone'])), ENT_QUOTES, 'UTF-8') : '';
$message = isset($_POST['message']) ? htmlspecialchars(strip_tags(trim($_POST['message'])), ENT_QUOTES, 'UTF-8') : '';

// バリデーション
$errors = array();

if (empty($name)) {
    $errors[] = '氏名は必須です。';
}

if (empty($company)) {
    $errors[] = '会社名は必須です。';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = '有効なメールアドレスを入力してください。';
}

if (empty($phone)) {
    $errors[] = '電話番号は必須です。';
}

if (empty($message)) {
    $errors[] = 'お問い合わせ内容は必須です。';
}

// エラーがある場合
if (!empty($errors)) {
    header('Content-Type: application/json');
    echo json_encode(array('success' => false, 'errors' => $errors));
    exit;
}

// タイムスタンプを取得
$timestamp = date('Y年m月d日 H:i:s');

// メールの件名
$subject = '【DXインキュベーション】お問い合わせがありました';

// メール本文の作成（HTML形式）
$mail_body = '<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
</head>
<body style="font-family: \'Hiragino Kaku Gothic ProN\', \'Hiragino Sans\', Meiryo, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #1a1f3a; border-bottom: 2px solid #1a1f3a; padding-bottom: 10px;">
            お問い合わせ内容
        </h2>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
                <td style="padding: 10px; background-color: #f5f5f5; border: 1px solid #ddd; font-weight: bold; width: 150px;">
                    氏名
                </td>
                <td style="padding: 10px; border: 1px solid #ddd;">
                    ' . $name . '
                </td>
            </tr>
            <tr>
                <td style="padding: 10px; background-color: #f5f5f5; border: 1px solid #ddd; font-weight: bold;">
                    会社名
                </td>
                <td style="padding: 10px; border: 1px solid #ddd;">
                    ' . $company . '
                </td>
            </tr>
            <tr>
                <td style="padding: 10px; background-color: #f5f5f5; border: 1px solid #ddd; font-weight: bold;">
                    メールアドレス
                </td>
                <td style="padding: 10px; border: 1px solid #ddd;">
                    ' . $email . '
                </td>
            </tr>
            <tr>
                <td style="padding: 10px; background-color: #f5f5f5; border: 1px solid #ddd; font-weight: bold;">
                    電話番号
                </td>
                <td style="padding: 10px; border: 1px solid #ddd;">
                    ' . $phone . '
                </td>
            </tr>
            <tr>
                <td style="padding: 10px; background-color: #f5f5f5; border: 1px solid #ddd; font-weight: bold; vertical-align: top;">
                    お問い合わせ内容
                </td>
                <td style="padding: 10px; border: 1px solid #ddd; white-space: pre-wrap;">
                    ' . nl2br($message) . '
                </td>
            </tr>
        </table>
        
        <p style="margin-top: 30px; font-size: 12px; color: #777;">
            このメールは、DXインキュベーション株式会社のお問い合わせフォームから送信されました。<br>
            送信日時: ' . $timestamp . '
        </p>
    </div>
</body>
</html>';

// メールヘッダーの設定
$headers = array();
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/html; charset=UTF-8';
$headers[] = 'Content-Transfer-Encoding: 8bit';
$headers[] = 'From: ' . mb_encode_mimeheader('DXインキュベーション お問い合わせフォーム', 'UTF-8') . ' <noreply@dx-incubation.com>';
$headers[] = 'Reply-To: ' . mb_encode_mimeheader($name, 'UTF-8') . ' <' . $email . '>';
$headers[] = 'X-Mailer: PHP/' . phpversion();

// メール送信
$mail_sent = @mail($to_email, $subject, $mail_body, implode("\r\n", $headers));

if ($mail_sent) {
    // 成功レスポンス
    header('Content-Type: application/json');
    echo json_encode(array('success' => true, 'message' => 'お問い合わせありがとうございます。送信が完了しました。'));
} else {
    // 失敗レスポンス
    header('Content-Type: application/json');
    echo json_encode(array('success' => false, 'errors' => array('メールの送信に失敗しました。しばらく時間をおいて再度お試しください。')));
}
?>

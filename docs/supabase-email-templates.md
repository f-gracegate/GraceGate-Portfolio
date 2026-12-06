# GraceGate — Supabase Auth email templates

Paste each block into Supabase → Authentication → Email Templates.
Set the **Subject** in the subject field and the **HTML** in the message body.

Supabase fills these variables automatically:
- `{{ .ConfirmationURL }}` — the action link (confirm / reset / sign-in)
- `{{ .Token }}` — a 6-digit code (used only in the reauthentication template)
- `{{ .Email }}` / `{{ .NewEmail }}` — the address(es) involved

Colours used: header `#7414e0`, button `#7414e0`, text `#1a1330`.

---

## 1. Confirm sign up
**Subject:** Confirm your GraceGate admin email

```html
<!-- CONFIRM SIGNUP -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3fa;margin:0;padding:24px 0;font-family:Helvetica,Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="width:480px;max-width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece7f6;">
      <tr><td bgcolor="#7414e0" style="background:#7414e0;padding:24px 32px;">
        <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">GraceGate</span>
        <span style="color:#d9c7ff;font-size:13px;"> &nbsp;Portfolio</span>
      </td></tr>
      <tr><td style="padding:32px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#1a1330;">Confirm your email</h1>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4a4458;">
          Thanks for setting up your GraceGate admin account. Confirm this email address to activate it.
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td bgcolor="#7414e0" style="border-radius:999px;">
            <a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">Confirm email</a>
          </td>
        </tr></table>
        <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a8499;">
          If the button doesn't work, copy this link into your browser:<br>
          <a href="{{ .ConfirmationURL }}" style="color:#7414e0;word-break:break-all;">{{ .ConfirmationURL }}</a>
        </p>
        <p style="margin:20px 0 0;font-size:13px;color:#8a8499;">If you didn't create this account, you can ignore this email.</p>
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid #ece7f6;">
        <p style="margin:0;font-size:12px;color:#a7a2b5;">GraceGate — Francis Amoako · Accra, Ghana</p>
      </td></tr>
    </table>
  </td></tr>
</table>
```

---

## 2. Reset password
**Subject:** Reset your GraceGate admin password

```html
<!-- RESET PASSWORD -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3fa;margin:0;padding:24px 0;font-family:Helvetica,Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="width:480px;max-width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece7f6;">
      <tr><td bgcolor="#7414e0" style="background:#7414e0;padding:24px 32px;">
        <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">GraceGate</span>
        <span style="color:#d9c7ff;font-size:13px;"> &nbsp;Portfolio</span>
      </td></tr>
      <tr><td style="padding:32px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#1a1330;">Reset your password</h1>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4a4458;">
          We received a request to reset the password for your GraceGate admin account. Click below to choose a new one. This link expires shortly.
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td bgcolor="#7414e0" style="border-radius:999px;">
            <a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">Set a new password</a>
          </td>
        </tr></table>
        <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a8499;">
          If the button doesn't work, copy this link into your browser:<br>
          <a href="{{ .ConfirmationURL }}" style="color:#7414e0;word-break:break-all;">{{ .ConfirmationURL }}</a>
        </p>
        <p style="margin:20px 0 0;font-size:13px;color:#8a8499;">If you didn't ask to reset your password, you can ignore this email — your password stays the same.</p>
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid #ece7f6;">
        <p style="margin:0;font-size:12px;color:#a7a2b5;">GraceGate — Francis Amoako · Accra, Ghana</p>
      </td></tr>
    </table>
  </td></tr>
</table>
```

---

## 3. Magic link (sign in by link)
**Subject:** Your GraceGate admin sign-in link

```html
<!-- MAGIC LINK -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3fa;margin:0;padding:24px 0;font-family:Helvetica,Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="width:480px;max-width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece7f6;">
      <tr><td bgcolor="#7414e0" style="background:#7414e0;padding:24px 32px;">
        <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">GraceGate</span>
        <span style="color:#d9c7ff;font-size:13px;"> &nbsp;Portfolio</span>
      </td></tr>
      <tr><td style="padding:32px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#1a1330;">Sign in to the dashboard</h1>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4a4458;">
          Click below to sign in to your GraceGate admin dashboard. This link works once and expires shortly.
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td bgcolor="#7414e0" style="border-radius:999px;">
            <a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">Sign in</a>
          </td>
        </tr></table>
        <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a8499;">
          If the button doesn't work, copy this link into your browser:<br>
          <a href="{{ .ConfirmationURL }}" style="color:#7414e0;word-break:break-all;">{{ .ConfirmationURL }}</a>
        </p>
        <p style="margin:20px 0 0;font-size:13px;color:#8a8499;">If you didn't request this, you can ignore this email.</p>
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid #ece7f6;">
        <p style="margin:0;font-size:12px;color:#a7a2b5;">GraceGate — Francis Amoako · Accra, Ghana</p>
      </td></tr>
    </table>
  </td></tr>
</table>
```

---

## 4. Change email address
**Subject:** Confirm your new GraceGate email

```html
<!-- CHANGE EMAIL -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3fa;margin:0;padding:24px 0;font-family:Helvetica,Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="width:480px;max-width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece7f6;">
      <tr><td bgcolor="#7414e0" style="background:#7414e0;padding:24px 32px;">
        <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">GraceGate</span>
        <span style="color:#d9c7ff;font-size:13px;"> &nbsp;Portfolio</span>
      </td></tr>
      <tr><td style="padding:32px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#1a1330;">Confirm your new email</h1>
        <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#4a4458;">
          You asked to change the email on your GraceGate admin account from {{ .Email }} to {{ .NewEmail }}. Confirm the change below.
        </p>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td bgcolor="#7414e0" style="border-radius:999px;">
            <a href="{{ .ConfirmationURL }}" style="display:inline-block;padding:13px 28px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">Confirm change</a>
          </td>
        </tr></table>
        <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#8a8499;">
          If the button doesn't work, copy this link into your browser:<br>
          <a href="{{ .ConfirmationURL }}" style="color:#7414e0;word-break:break-all;">{{ .ConfirmationURL }}</a>
        </p>
        <p style="margin:20px 0 0;font-size:13px;color:#8a8499;">If you didn't request this change, ignore this email and your address stays the same.</p>
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid #ece7f6;">
        <p style="margin:0;font-size:12px;color:#a7a2b5;">GraceGate — Francis Amoako · Accra, Ghana</p>
      </td></tr>
    </table>
  </td></tr>
</table>
```

---

## 5. Reauthentication (verification code)
**Subject:** Your GraceGate verification code

```html
<!-- REAUTHENTICATION -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f3fa;margin:0;padding:24px 0;font-family:Helvetica,Arial,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="width:480px;max-width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #ece7f6;">
      <tr><td bgcolor="#7414e0" style="background:#7414e0;padding:24px 32px;">
        <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">GraceGate</span>
        <span style="color:#d9c7ff;font-size:13px;"> &nbsp;Portfolio</span>
      </td></tr>
      <tr><td style="padding:32px;">
        <h1 style="margin:0 0 12px;font-size:20px;color:#1a1330;">Your verification code</h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#4a4458;">
          Enter this code to confirm it's you:
        </p>
        <div style="font-size:30px;font-weight:700;letter-spacing:6px;color:#7414e0;background:#f3eefc;border-radius:12px;padding:16px 0;text-align:center;">{{ .Token }}</div>
        <p style="margin:20px 0 0;font-size:13px;color:#8a8499;">If you didn't request this code, you can ignore this email.</p>
      </td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid #ece7f6;">
        <p style="margin:0;font-size:12px;color:#a7a2b5;">GraceGate — Francis Amoako · Accra, Ghana</p>
      </td></tr>
    </table>
  </td></tr>
</table>
```

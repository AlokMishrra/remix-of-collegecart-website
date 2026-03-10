import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Key, Mail, Send, X, Loader2 } from "lucide-react";

interface Props {
  app: any;
  // Clarification props
  showClarificationForm: string | null;
  setShowClarificationForm: (id: string | null) => void;
  clarificationMessage: string;
  setClarificationMessage: (msg: string) => void;
  submittingClarification: boolean;
  submitClarificationRequest: (app: any) => void;
  // Credentials props
  showCredentialsForm: string | null;
  setShowCredentialsForm: (id: string | null) => void;
  credentialsForm: { username: string; password: string };
  setCredentialsForm: (form: { username: string; password: string }) => void;
  submittingCredentials: boolean;
  submitCredentials: (app: any) => void;
}

export const AdminClarificationCredentials = ({
  app,
  showClarificationForm,
  setShowClarificationForm,
  clarificationMessage,
  setClarificationMessage,
  submittingClarification,
  submitClarificationRequest,
  showCredentialsForm,
  setShowCredentialsForm,
  credentialsForm,
  setCredentialsForm,
  submittingCredentials,
  submitCredentials,
}: Props) => {
  return (
    <>
      {/* ─── Clarification Request Section ─── */}
      <div className="border border-border rounded-xl p-4 space-y-3 bg-orange-50/50">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-orange-600" /> Need Clarification
          </h4>
          <button
            onClick={() => setShowClarificationForm(showClarificationForm === app.id ? null : app.id)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors"
          >
            {showClarificationForm === app.id ? <X className="h-3 w-3" /> : <HelpCircle className="h-3 w-3" />}
            {showClarificationForm === app.id ? "Cancel" : "Request Clarification"}
          </button>
        </div>

        {app.clarification_requested && (
          <div className="bg-orange-100 border border-orange-200 rounded-lg p-3">
            <p className="text-xs font-medium text-orange-900 mb-1">Clarification Requested</p>
            <p className="text-sm text-orange-800">{app.clarification_message}</p>
            <p className="text-xs text-orange-600 mt-2">
              Requested on {new Date(app.clarification_requested_at).toLocaleDateString()}
            </p>
          </div>
        )}

        <AnimatePresence>
          {showClarificationForm === app.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-card rounded-lg p-3 border border-border space-y-3"
            >
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">
                  What do you need clarification on?
                </label>
                <textarea
                  value={clarificationMessage}
                  onChange={(e) => setClarificationMessage(e.target.value)}
                  rows={3}
                  placeholder="e.g. Please provide more details about your vehicle registration, or clarify your availability..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50 resize-none"
                />
              </div>
              <button
                onClick={() => submitClarificationRequest(app)}
                disabled={submittingClarification}
                className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-full text-xs font-semibold hover:bg-orange-700 transition-colors disabled:opacity-50"
              >
                {submittingClarification ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Send className="h-3 w-3" />
                )}
                {submittingClarification ? "Sending..." : "Send Clarification Request"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Portal Credentials Section ─── */}
      <div className="border border-border rounded-xl p-4 space-y-3 bg-green-50/50">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Key className="h-4 w-4 text-green-600" /> Portal Credentials
          </h4>
          <button
            onClick={() => setShowCredentialsForm(showCredentialsForm === app.id ? null : app.id)}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-colors"
          >
            {showCredentialsForm === app.id ? <X className="h-3 w-3" /> : <Key className="h-3 w-3" />}
            {showCredentialsForm === app.id ? "Cancel" : "Provide Credentials"}
          </button>
        </div>

        {app.credentials_sent && (
          <div className="bg-green-100 border border-green-200 rounded-lg p-3">
            <p className="text-xs font-medium text-green-900 mb-2 flex items-center gap-1">
              <Mail className="h-3 w-3" /> Credentials Sent
            </p>
            <div className="text-sm text-green-800 space-y-1">
              <p>
                <span className="font-medium">Username:</span> {app.portal_username}
              </p>
              <p>
                <span className="font-medium">Password:</span> {app.portal_password}
              </p>
            </div>
            <p className="text-xs text-green-600 mt-2">
              Sent on {new Date(app.credentials_sent_at).toLocaleDateString()}
            </p>
          </div>
        )}

        <AnimatePresence>
          {showCredentialsForm === app.id && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-card rounded-lg p-3 border border-border space-y-3"
            >
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Portal Username</label>
                <input
                  type="text"
                  value={credentialsForm.username}
                  onChange={(e) => setCredentialsForm({ ...credentialsForm, username: e.target.value })}
                  placeholder="e.g. partner123 or email"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-500/50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Portal Password</label>
                <input
                  type="text"
                  value={credentialsForm.password}
                  onChange={(e) => setCredentialsForm({ ...credentialsForm, password: e.target.value })}
                  placeholder="Generate a secure password"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-green-500/50"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  This will be sent to: {app.email || app.phone}
                </p>
              </div>
              <button
                onClick={() => submitCredentials(app)}
                disabled={submittingCredentials}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full text-xs font-semibold hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {submittingCredentials ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Mail className="h-3 w-3" />
                )}
                {submittingCredentials ? "Sending..." : "Send Credentials via Email"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

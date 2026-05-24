using System;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

namespace PortfolioTools
{
    public class AutoClickerDownloaderForm : Form
    {
        private readonly Label statusLabel;
        private readonly Button downloadButton;

        public AutoClickerDownloaderForm()
        {
            Text = "Auto Clicker Downloader";
            Width = 460;
            Height = 300;
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            BackColor = Color.FromArgb(15, 23, 42);
            Font = new Font("Segoe UI", 10F, FontStyle.Regular);

            var titleLabel = new Label
            {
                Text = "Blur Auto Clicker",
                ForeColor = Color.FromArgb(248, 250, 252),
                Font = new Font("Segoe UI", 22F, FontStyle.Bold),
                AutoSize = false,
                TextAlign = ContentAlignment.MiddleCenter,
                Left = 24,
                Top = 24,
                Width = 396,
                Height = 48
            };

            var bodyLabel = new Label
            {
                Text = "Press the button to download the Auto Clicker app as an HTML file.",
                ForeColor = Color.FromArgb(203, 213, 225),
                AutoSize = false,
                TextAlign = ContentAlignment.MiddleCenter,
                Left = 40,
                Top = 82,
                Width = 360,
                Height = 44
            };

            downloadButton = new Button
            {
                Text = "Download Auto Clicker",
                BackColor = Color.FromArgb(56, 189, 248),
                ForeColor = Color.FromArgb(15, 23, 42),
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 11F, FontStyle.Bold),
                Left = 105,
                Top = 146,
                Width = 230,
                Height = 48,
                Cursor = Cursors.Hand
            };
            downloadButton.FlatAppearance.BorderSize = 0;
            downloadButton.Click += DownloadButton_Click;

            statusLabel = new Label
            {
                Text = "Ready",
                ForeColor = Color.FromArgb(148, 163, 184),
                AutoSize = false,
                TextAlign = ContentAlignment.MiddleCenter,
                Left = 24,
                Top = 210,
                Width = 396,
                Height = 32
            };

            Controls.Add(titleLabel);
            Controls.Add(bodyLabel);
            Controls.Add(downloadButton);
            Controls.Add(statusLabel);
        }

        private void DownloadButton_Click(object sender, EventArgs e)
        {
            try
            {
                string downloadsPath = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                    "Downloads"
                );

                Directory.CreateDirectory(downloadsPath);

                string outputPath = GetAvailableFilePath(Path.Combine(downloadsPath, "BlurAutoClicker.html"));
                Assembly assembly = Assembly.GetExecutingAssembly();

                using (Stream resourceStream = assembly.GetManifestResourceStream("AutoClickerApp"))
                {
                    if (resourceStream == null)
                    {
                        throw new InvalidOperationException("The Auto Clicker app was not embedded in this EXE.");
                    }

                    using (FileStream fileStream = File.Create(outputPath))
                    {
                        resourceStream.CopyTo(fileStream);
                    }
                }

                statusLabel.ForeColor = Color.FromArgb(94, 234, 212);
                statusLabel.Text = "Downloaded to: " + outputPath;
            }
            catch (Exception ex)
            {
                statusLabel.ForeColor = Color.FromArgb(248, 113, 113);
                statusLabel.Text = "Download failed: " + ex.Message;
            }
        }

        private static string GetAvailableFilePath(string path)
        {
            if (!File.Exists(path))
            {
                return path;
            }

            string directory = Path.GetDirectoryName(path);
            string fileName = Path.GetFileNameWithoutExtension(path);
            string extension = Path.GetExtension(path);

            for (int i = 2; i < 1000; i++)
            {
                string candidate = Path.Combine(directory, fileName + "-" + i + extension);
                if (!File.Exists(candidate))
                {
                    return candidate;
                }
            }

            return Path.Combine(directory, fileName + "-" + DateTime.Now.ToString("yyyyMMddHHmmss") + extension);
        }

        [STAThread]
        public static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new AutoClickerDownloaderForm());
        }
    }
}
